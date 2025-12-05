
import { BengaliContext, Pitch, Voice, VoiceOption, Option, Speed } from './types';
import { MaleIcon, FemaleIcon } from './components/IconComponents';

export const PREVIEW_TEXT = {
    bengali: "আমার কন্ঠস্বর কেমন লাগছে?",
};

export const BENGALI_CONTEXTS: Option[] = [
    { value: 'casual', label: 'Casual', description: "casual, everyday conversational" },
    { value: 'happy', label: 'Happy', description: "happy, cheerful" },
    { value: 'dramatic', label: 'Dramatic', description: "dramatic and expressive" },
    { value: 'documentary', label: 'Documentary', description: "clear, formal, and narrative" },
    { value: 'horror', label: 'Horror', description: "spooky and suspenseful" },
];

export const VOICE_OPTIONS: VoiceOption[] = [
    { value: 'female-standard', label: 'Female', apiValue: 'Kore', icon: FemaleIcon },
    { value: 'male-standard', label: 'Male', apiValue: 'Puck', icon: MaleIcon },
    { value: 'female-warm', label: 'Storyteller', apiValue: 'Zephyr', icon: FemaleIcon },
    { value: 'male-deep', label: 'Narrator', apiValue: 'Charon', icon: MaleIcon },
    { value: 'deep', label: 'Deep', apiValue: 'Charon', icon: MaleIcon, promptDescriptor: 'deep' },
    { value: 'low-pitched', label: 'Low-pitched', apiValue: 'Charon', icon: MaleIcon, promptDescriptor: 'low-pitched' },
    { value: 'grave', label: 'Grave', apiValue: 'Charon', icon: MaleIcon, promptDescriptor: 'grave' },
    { value: 'solemn', label: 'Solemn', apiValue: 'Puck', icon: MaleIcon, promptDescriptor: 'solemn' },
    { value: 'authoritative', label: 'Authoritative', apiValue: 'Charon', icon: MaleIcon, promptDescriptor: 'authoritative' },
    { value: 'powerful', label: 'Powerful', apiValue: 'Puck', icon: MaleIcon, promptDescriptor: 'powerful' },
    { value: 'calm-grave', label: 'Calm & Grave', apiValue: 'Charon', icon: MaleIcon, promptDescriptor: 'calm yet grave' },
    { value: 'firm', label: 'Firm', apiValue: 'Puck', icon: MaleIcon, promptDescriptor: 'firm' },
    { value: 'soft', label: 'Soft', apiValue: 'Zephyr', icon: FemaleIcon, promptDescriptor: 'soft, calm, gentle, and soothing' },
    { value: 'sharp', label: 'Sharp', apiValue: 'Kore', icon: FemaleIcon, promptDescriptor: 'sharp, clear, and piercing' },
    { value: 'gentle', label: 'Gentle', apiValue: 'Zephyr', icon: FemaleIcon, promptDescriptor: 'gentle, sweet and emotional' },
    { value: 'sweet', label: 'Sweet', apiValue: 'Zephyr', icon: FemaleIcon, promptDescriptor: 'sweet, melodious and pleasant' },
    { value: 'high-pitched', label: 'High-pitched', apiValue: 'Kore', icon: FemaleIcon, promptDescriptor: 'high-pitched, bright, and lively' },
    { value: 'raspy', label: 'Raspy', apiValue: 'Charon', icon: MaleIcon, promptDescriptor: 'raspy, rough and slightly gritty' },
    { value: 'nasal', label: 'Nasal', apiValue: 'Puck', icon: MaleIcon, promptDescriptor: 'nasal' },
    { value: 'clear', label: 'Clear', apiValue: 'Puck', icon: MaleIcon, promptDescriptor: 'clear, crisp, and distinct' },
    { value: 'strong', label: 'Strong', apiValue: 'Fenrir', icon: MaleIcon, promptDescriptor: 'strong, confident, and firm' },
    { value: 'tender', label: 'Tender', apiValue: 'Zephyr', icon: FemaleIcon, promptDescriptor: 'tender, soft, and affectionate' },
    { value: 'calm-voice', label: 'Calm', apiValue: 'Charon', icon: MaleIcon, promptDescriptor: 'calm, slow, and relaxed' },
    { value: 'emotional', label: 'Emotional', apiValue: 'Zephyr', icon: FemaleIcon, promptDescriptor: 'emotional and expressive' },
    { value: 'robotic', label: 'Robotic', apiValue: 'Puck', icon: MaleIcon, promptDescriptor: 'robotic, mechanical, and flat' },
    { value: 'dramatic-voice', label: 'Dramatic', apiValue: 'Puck', icon: MaleIcon, promptDescriptor: 'dramatic, expressive, and theatrical' },
    { value: 'energetic', label: 'Energetic', apiValue: 'Kore', icon: FemaleIcon, promptDescriptor: 'energetic and enthusiastic' },
    { value: 'creepy', label: 'Creepy', apiValue: 'Charon', icon: MaleIcon, promptDescriptor: 'creepy, eerie, and scary' },
    { value: 'child-like', label: 'Child-like', apiValue: 'Kore', icon: FemaleIcon, promptDescriptor: 'child-like, light, and playful' },
    { value: 'child-boy-indian', label: 'Child Boy', apiValue: 'Puck', icon: MaleIcon, promptDescriptor: 'with an Indian accent as a young boy' },
];

export const PITCH_OPTIONS: { value: Pitch; label: string }[] = [
    { value: -2, label: 'Very Low' },
    { value: -1, label: 'Low' },
    { value: 0, label: 'Normal' },
    { value: 1, label: 'High' },
    { value: 2, label: 'Very High' },
];

export const SPEED_OPTIONS: { value: Speed; label: string; descriptor: string }[] = [
    { value: -2, label: 'Very Slow', descriptor: 'very slowly' },
    { value: -1, label: 'Slow', descriptor: 'slowly' },
    { value: 0, label: 'Normal', descriptor: '' },
    { value: 1, label: 'Fast', descriptor: 'quickly' },
    { value: 2, label: 'Very Fast', descriptor: 'very quickly' },
];
