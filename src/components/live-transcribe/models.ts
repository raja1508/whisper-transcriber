export type ModelId = 'tiny' | 'base';

export type ModelInfo = {
  id: ModelId;
  name: string;
  description: string;
  sizeMb: number;
};

export const MODELS: ModelInfo[] = [
  { id: 'tiny', name: 'Tiny', description: 'Fastest, lighter accuracy', sizeMb: 75 },
  { id: 'base', name: 'Base', description: 'Slower, more accurate', sizeMb: 145 },
];

export type ModelStatus = 'active' | 'ready' | 'initializing' | 'not-installed';
export type LogTone = 'active' | 'idle' | 'info';
export type LogEntry = { id: string; time: string; message: string; tone: LogTone };