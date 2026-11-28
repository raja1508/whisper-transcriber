// app/(tabs)/live-transcriber.tsx
// Live transcribe using ONLY expo-audio for the microphone + your useWhisperModels hook.
// "Near-live": record short chunks, transcribe each chunk as soon as it's done, append to the transcript.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AudioModule,
  AudioQuality,
  IOSOutputFormat,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
  type RecordingOptions,
} from 'expo-audio';
import { File } from 'expo-file-system';
import type { WhisperContext } from 'whisper.rn/index';
import { LiveTranscribeScreen } from '@/components/live-transcribe/LiveTranscribeScreen';
import type { LogEntry, ModelId, ModelStatus } from '@/components/live-transcribe/models';
import { copyText } from '@/components/live-transcribe/copyText';
import { useWhisperModels } from '@/hooks/useWhisperModels'; // ← adjust to wherever your hook file lives

const LANGUAGE = 'en'; // tiny is English-only
const CHUNK_SECONDS = 5; // shorter = feels more live, but each chunk has less context
const MIN_CHUNK_MS = 700; // ignore tiny leftover chunks when you press stop
const BARS = 32;

// Whisper wants 16 kHz mono 16-bit PCM WAV. iOS can record that directly.
// Android's recorder can't write WAV, so it records AAC (.m4a), see notes.
const RECORDING_OPTIONS: RecordingOptions = {
  extension: '.wav',
  sampleRate: 16000,
  numberOfChannels: 1,
  bitRate: 256000,
  isMeteringEnabled: true,
  android: { extension: '.m4a', outputFormat: 'mpeg4', audioEncoder: 'aac' },
  ios: {
    outputFormat: IOSOutputFormat.LINEARPCM,
    audioQuality: AudioQuality.HIGH,
    linearPCMBitDepth: 16,
    linearPCMIsBigEndian: false,
    linearPCMIsFloat: false,
  },
  web: {},
};

const nowTime = () => new Date().toTimeString().slice(0, 8);
const nameOf = (id: ModelId) => (id === 'tiny' ? 'Tiny' : 'Base');
// drop things like [BLANK_AUDIO] or (music) that Whisper emits for silence
const clean = (t: string) => t.replace(/\[[^\]]*\]|\([^)]*\)/g, '').trim();

export default function LiveTranscriber() {
  const whisper = useWhisperModels();
  const recorder = useAudioRecorder(RECORDING_OPTIONS);
  const recState = useAudioRecorderState(recorder, 100);

  const [model, setModel] = useState<ModelId>('tiny');
  const [loadingId, setLoadingId] = useState<ModelId | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [chunks, setChunks] = useState<string[]>([]);
  const [processing, setProcessing] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [levels, setLevels] = useState<number[]>(() => Array(BARS).fill(0));
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const activeRef = useRef(false);
  const wakeRef = useRef<(() => void) | null>(null);
  const loopRef = useRef<Promise<void> | null>(null);
  const queueRef = useRef<Promise<void>>(Promise.resolve());
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const logCounter = useRef(0);

  const log = useCallback((message: string, tone: LogEntry['tone'] = 'info') => {
    setLogs((prev) => [...prev.slice(-19), { id: String(logCounter.current++), time: nowTime(), message, tone }]);
  }, []);

  useEffect(() => {
    log('Engine · idle, pick a model and press play');
    return () => {
      activeRef.current = false;
      wakeRef.current?.();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [log]);

  // Real waveform from the mic's metering (dB → 0..1)
  useEffect(() => {
    if (!isRecording) return;
    const db = recState.metering ?? -60;
    const v = Math.max(0, Math.min(1, (db + 60) / 60));
    setLevels((prev) => [...prev.slice(1), v]);
  }, [recState, isRecording]);

  // ── Transcribe one finished chunk ──
  const transcribeChunk = async (ctx: WhisperContext, uri: string) => {
    setProcessing((n) => n + 1);
    try {
      const { promise } = ctx.transcribe(uri, { language: LANGUAGE });
      const { result } = await promise;
      const text = clean(result);
      if (text) setChunks((prev) => [...prev, text]);
    } catch (e) {
      log(`Transcribe error · ${e instanceof Error ? e.message : String(e)}`, 'idle');
    } finally {
      setProcessing((n) => n - 1);
      try {
        new File(uri).delete();
      } catch {
        // already gone
      }
    }
  };

  // ── Record chunk → stop → queue transcription → repeat ──
  const runLoop = async (ctx: WhisperContext) => {
    while (activeRef.current) {
      const startedAt = Date.now();
      await recorder.prepareToRecordAsync();
      recorder.record();
      await new Promise<void>((resolve) => {
        wakeRef.current = resolve;
        setTimeout(resolve, CHUNK_SECONDS * 1000);
      });
      await recorder.stop();
      const uri = recorder.uri;
      if (uri && Date.now() - startedAt >= MIN_CHUNK_MS) {
        queueRef.current = queueRef.current.then(() => transcribeChunk(ctx, uri)); // one at a time
      }
    }
  };

  const start = async () => {
    try {
      const permission = await AudioModule.requestRecordingPermissionsAsync();
      if (!permission.granted) {
        log('Microphone · permission denied', 'idle');
        return;
      }
      log('Microphone · permission granted');
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });

      let ctx = whisper.whisperContext;
      if (!ctx || whisper.currentModelId !== model) {
        setLoadingId(model);
        if (whisper.whisperContext) await whisper.whisperContext.release(); // free the old model
        log(`${nameOf(model)} model · ${whisper.isModelDownloaded(model) ? 'initializing…' : 'downloading…'}`);
        const res = await whisper.initializeWhisperModel(model);
        ctx = res.whisperContext;
        log(`${nameOf(model)} model · loaded, active`, 'active');
        setLoadingId(null);
      }

      setChunks([]);
      setSeconds(0);
      setLevels(Array(BARS).fill(0));
      activeRef.current = true;
      setIsRecording(true);
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
      log(`Mic · recording, transcribing every ${CHUNK_SECONDS}s`, 'active');

      loopRef.current = runLoop(ctx)
        .catch((e) => log(`Recorder error · ${e instanceof Error ? e.message : String(e)}`, 'idle'))
        .finally(() => {
          activeRef.current = false;
          if (timerRef.current) clearInterval(timerRef.current);
          timerRef.current = null;
          setIsRecording(false);
          log('Mic · stopped', 'idle');
        });
    } catch (e) {
      setLoadingId(null);
      log(`Error · ${e instanceof Error ? e.message : String(e)}`, 'idle');
    }
  };

  const stop = async () => {
    activeRef.current = false;
    wakeRef.current?.(); // end the current chunk now, it still gets transcribed
    await loopRef.current;
  };

  // ── What the screen shows ──
  const fullText = chunks.join(' ');
  const pendingText = processing > 0 ? '…' : '';
  const pct = Math.round(whisper.getDownloadProgress(model) * 100);

  const modelStatus = (id: ModelId): { status: ModelStatus; label?: string } => {
    if (loadingId === id) {
      return whisper.isDownloading
        ? { status: 'initializing', label: `Downloading ${Math.round(whisper.getDownloadProgress(id) * 100)}%` }
        : { status: 'initializing' };
    }
    if (whisper.currentModelId === id && whisper.whisperContext) return { status: 'active' };
    if (whisper.isModelDownloaded(id)) return { status: 'ready' };
    return { status: 'not-installed' };
  };

  const statusText = loadingId
    ? whisper.isDownloading
      ? `Downloading ${nameOf(loadingId)} model… ${pct}%`
      : `Initializing ${nameOf(loadingId)} model…`
    : isRecording && chunks.length === 0
      ? `Listening… text appears every ${CHUNK_SECONDS} seconds.`
      : undefined;

  return (
    <LiveTranscribeScreen
      model={model}
      onModelChange={setModel}
      isRecording={isRecording}
      onToggleRecording={() => (isRecording ? stop() : start())}
      transcript={fullText}
      pendingText={pendingText}
      seconds={seconds}
      logs={logs}
      levels={levels}
      modelStatus={modelStatus}
      busy={loadingId !== null}
      statusText={statusText}
      onClear={() => setChunks([])}
      onCopy={() => copyText(fullText)}
    />
  );
}