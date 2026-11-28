// app/(tabs)/models.tsx — Models screen with hard-coded data (delete / re-download work visually only).
import React, { useState } from 'react';
import { ModelsScreen } from '@/components/live-transcribe/ModelsScreen';
import type { ModelId } from '@/components/live-transcribe/models';

export default function Models() {
  const [downloaded, setDownloaded] = useState<Record<ModelId, boolean>>({ tiny: true, base: true });

  return (
    <ModelsScreen
      downloaded={downloaded}
      activeModel="tiny"
      onDelete={(id) => setDownloaded((d) => ({ ...d, [id]: false }))}
      onDownload={(id) => setDownloaded((d) => ({ ...d, [id]: true }))}
    />
  );
}