// app/index.tsx — Home: saved transcripts (hard-coded data, delete + copy, tap to expand).
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { HomeScreen, TranscriptSection } from "@/components/live-transcribe";

const INITIAL: TranscriptSection[] = [
  {
    title: 'Today',
    items: [
      {
        id: '1',
        title: 'Team standup',
        duration: '13m 12s',
        time: '9:41 AM',
        text:
          'Hey, I wanted to check in about the project update. How are things going on your side? Everything is moving along well. ' +
          'We’ve completed the main design screens and are now working on the final details. That’s great to hear. ' +
          'Do you think we’ll be ready to share the final version by the end of this week? I think so, we just need one more review pass on the onboarding flow.',
      },
      {
        id: '2',
        title: 'Client call - Meridian',
        duration: '42m 19s',
        time: '8:05 AM',
        text:
          'That’s fantastic news! Are we on track to finalize the contract by Friday? Yes, legal has signed off on the main terms, ' +
          'and the only open item is the support window. They asked for twenty-four hour coverage, which we can offer for the first quarter and then revisit.',
      },
    ],
  },
  {
    title: 'Yesterday',
    items: [
      {
        id: '3',
        title: 'Voice memo',
        duration: '00m 40s',
        time: '6:12 PM',
        text: 'Remember to book the dentist, pick up the parcel from the post office, and send the revised invoice before the end of the month.',
      },
      {
        id: '4',
        title: 'Lecture notes ch. 4',
        duration: '1.5h 12s',
        time: '2:30 PM',
        text:
          'That’s fantastic to hear. Chapter four covers how signals are sampled and why the sampling rate has to be at least twice the highest frequency. ' +
          'We then looked at aliasing with a few examples, and finished with how filters are used to avoid it in practice.',
      },
      {
        id: '5',
        title: 'Client meeting',
        duration: '36m 32s',
        time: '11:00 AM',
        text:
          'That’s wonderful to hear! Do you think we’ll be able to share the first prototype next week? We should have something clickable by Tuesday, ' +
          'and we can walk through it together on Wednesday morning to collect feedback.',
      },
    ],
  },
];

export default function Index() {
  const router = useRouter();
  const [sections, setSections] = useState(INITIAL);

  const remove = (id: string) =>
    setSections((prev) => prev.map((s) => ({ ...s, items: s.items.filter((t) => t.id !== id) })));

  return <HomeScreen sections={sections} onDelete={remove} />;
}