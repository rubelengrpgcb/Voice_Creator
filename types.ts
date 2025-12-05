import type React from 'react';

declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }
}

export type Voice = 'female-standard' | 'male-standard' | 'female-warm' | 'male-deep' | 'deep' | 'low-pitched' | 'grave' | 'solemn' | 'authoritative' | 'powerful' | 'calm-grave' | 'firm' | 'soft' | 'sharp' | 'gentle' | 'sweet' | 'high-pitched' | 'raspy' | 'nasal' | 'clear' | 'strong' | 'tender' | 'calm-voice' | 'emotional' | 'robotic' | 'dramatic-voice' | 'energetic' | 'creepy' | 'child-like' | 'child-boy-indian';

export type BengaliContext = 'documentary' | 'horror' | 'happy' | 'casual' | 'dramatic';

export type Pitch = -2 | -1 | 0 | 1 | 2;

export type Speed = -2 | -1 | 0 | 1 | 2;

export interface VoiceOption {
    value: Voice;
    label: string;
    apiValue: string;
    icon: React.ComponentType;
    promptDescriptor?: string;
}

export interface Option {
    value: string;
    label: string;
    description?: string;
}