
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';
import { Voice, BengaliContext, VoiceOption, Pitch, Speed, Option } from './types';
import { PREVIEW_TEXT, BENGALI_CONTEXTS, VOICE_OPTIONS, PITCH_OPTIONS, SPEED_OPTIONS } from './constants';
import { bufferToWav, decode, decodeAudioData } from './utils/audioUtils';
import { DownloadIcon, LoaderIcon, PlayIcon } from './components/IconComponents';

const App: React.FC = () => {
    const [hasKey, setHasKey] = useState<boolean>(false);
    const [text, setText] = useState<string>('হ্যালো, ভয়েস সিন্থেসিসের ভবিষ্যতে স্বাগতম। এখানে যেকোনো কিছু লিখুন।');
    const [voice, setVoice] = useState<Voice>('female-standard');
    const [bengaliContext, setBengaliContext] = useState<BengaliContext>('casual');
    const [pitch, setPitch] = useState<Pitch>(0);
    const [speed, setSpeed] = useState<Speed>(0);

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isGeneratingPreview, setIsGeneratingPreview] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        const checkKey = async () => {
            if (window.aistudio) {
                const has = await window.aistudio.hasSelectedApiKey();
                setHasKey(has);
            } else {
                 // Fallback if running outside of the expected environment (e.g. standard local dev without overlay)
                 // In this case, we assume the user has set the .env file if the overlay object isn't present.
                 setHasKey(true);
            }
        };
        checkKey();
    }, []);

    const handleSelectKey = async () => {
        if (window.aistudio) {
            await window.aistudio.openSelectKey();
            setHasKey(true);
        }
    };
    
    const generateSpeech = useCallback(async (inputText: string, voiceToUse: Voice, isPreview: boolean = false) => {
        if (!inputText) {
            setError('Please enter some text to generate speech.');
            return;
        }

        setError(null);
        if(!isPreview) setIsLoading(true);
        else setIsGeneratingPreview(voiceToUse);

        try {
            // The API key is injected automatically into process.env.API_KEY by the environment wrapper
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            
            const selectedVoice = VOICE_OPTIONS.find(v => v.value === voiceToUse);
            if (!selectedVoice) throw new Error("Voice not found");
            
            const pitchText = PITCH_OPTIONS.find(p => p.value === pitch)?.label.toLowerCase() || '';
            const speedDescriptor = SPEED_OPTIONS.find(s => s.value === speed)?.descriptor || '';
            const contextDescription = BENGALI_CONTEXTS.find(c => c.value === bengaliContext)?.description;

            let instruction = `Please say the following in a native Bengali accent`;
            const qualities = [selectedVoice.promptDescriptor, contextDescription].filter(Boolean);
            
            if (qualities.length > 0) {
                instruction += ` with a ${qualities.join(' and ')} tone`;
            }

            if (pitch !== 0 && pitchText) {
                instruction += `, in a ${pitchText} voice`;
            }
            
            if (speedDescriptor) {
                instruction += `, and say it ${speedDescriptor}`;
            }

            const prompt = `${instruction}: "${inputText}"`;
            
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash-preview-tts",
                contents: [{ parts: [{ text: prompt }] }],
                config: {
                    responseModalities: [Modality.AUDIO],
                    speechConfig: {
                        voiceConfig: {
                            prebuiltVoiceConfig: { voiceName: selectedVoice.apiValue },
                        },
                    },
                },
            });
            
            const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

            if (base64Audio) {
                const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
                const decodedBytes = decode(base64Audio);
                const audioBuffer = await decodeAudioData(decodedBytes, audioContext, 24000, 1);
                const wavBlob = bufferToWav(audioBuffer);
                const url = URL.createObjectURL(wavBlob);

                if (isPreview) {
                    const audio = new Audio(url);
                    audio.play();
                } else {
                    setAudioUrl(url);
                }
            } else {
                throw new Error("No audio data received from API.");
            }
        } catch (e: any) {
            console.error(e);
            if (e.message && e.message.includes('Requested entity was not found')) {
                setHasKey(false);
                setError('API Key invalid or expired. Please select a key again.');
            } else {
                setError(e.message || 'An unexpected error occurred.');
            }
            setAudioUrl(null);
        } finally {
            if(!isPreview) setIsLoading(false);
            setIsGeneratingPreview(null);
        }
    }, [bengaliContext, pitch, speed]);

    const handleGenerate = () => {
        generateSpeech(text, voice);
    };

    const handlePreview = (voiceType: Voice) => {
        generateSpeech(PREVIEW_TEXT.bengali, voiceType, true);
    };

    if (!hasKey) {
        return (
            <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 selection:bg-teal-400/30">
                <div className="max-w-md w-full bg-slate-800/50 rounded-2xl p-8 text-center border border-slate-700 shadow-2xl">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-300 to-purple-400 text-transparent bg-clip-text mb-4">
                        Welcome
                    </h1>
                    <p className="text-slate-300 mb-8 leading-relaxed">
                        To use the AI Bengali Voice Studio, please connect your Google Cloud project with the Gemini API enabled.
                    </p>
                    <button
                        onClick={handleSelectKey}
                        className="w-full bg-gradient-to-r from-teal-500 to-purple-600 hover:from-teal-400 hover:to-purple-500 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-teal-500/20"
                    >
                        Get Started
                    </button>
                    <p className="mt-6 text-xs text-slate-500">
                         By continuing, you use your own API key. See <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:underline">billing documentation</a>.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 selection:bg-teal-400/30">
            <div className="w-full max-w-6xl mx-auto">
                <header className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-300 to-purple-400 text-transparent bg-clip-text">
                        AI Bengali Voice Studio
                    </h1>
                    <p className="text-slate-400 mt-2">Craft natural-sounding Bengali speech with a variety of professional voices.</p>
                </header>

                <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Panel: Text Input */}
                    <div className="bg-slate-800/50 rounded-2xl p-6 flex flex-col h-[60vh] lg:h-auto border border-slate-700/50">
                        <textarea
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="Type or paste your text here..."
                            className="w-full flex-grow bg-transparent border-2 border-slate-700 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all duration-300 resize-none text-lg leading-relaxed"
                        />
                    </div>

                    {/* Right Panel: Settings & Actions */}
                    <div className="space-y-6">
                        <SettingsCard title="Voice">
                            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
                                {VOICE_OPTIONS.map((v: VoiceOption) => (
                                    <VoiceButton
                                        key={v.value}
                                        label={v.label}
                                        icon={v.icon}
                                        isActive={voice === v.value}
                                        onClick={() => setVoice(v.value)}
                                        onPreview={() => handlePreview(v.value)}
                                        isPreviewing={isGeneratingPreview === v.value}
                                    />
                                ))}
                            </div>
                        </SettingsCard>
                        
                        <SettingsCard title="Context & Emotion">
                             <SegmentedControl
                                options={BENGALI_CONTEXTS}
                                selected={bengaliContext}
                                setSelected={(val) => setBengaliContext(val as BengaliContext)}
                            />
                        </SettingsCard>

                        <SettingsCard title="Speed">
                            <div className="flex items-center gap-4">
                                <span className="text-sm text-slate-400 w-20">Slow</span>
                                <input
                                    type="range"
                                    min="-2"
                                    max="2"
                                    step="1"
                                    value={speed}
                                    onChange={(e) => setSpeed(parseInt(e.target.value, 10) as Speed)}
                                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-400"
                                />
                                <span className="text-sm text-slate-400 w-20 text-right">Fast</span>
                            </div>
                        </SettingsCard>

                        <SettingsCard title="Pitch">
                            <div className="flex items-center gap-4">
                                <span className="text-sm text-slate-400 w-20">Low</span>
                                <input
                                    type="range"
                                    min="-2"
                                    max="2"
                                    step="1"
                                    value={pitch}
                                    onChange={(e) => setPitch(parseInt(e.target.value, 10) as Pitch)}
                                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-400"
                                />
                                <span className="text-sm text-slate-400 w-20 text-right">High</span>
                            </div>
                        </SettingsCard>

                        <div className="mt-8">
                             <button
                                onClick={handleGenerate}
                                disabled={isLoading}
                                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-teal-500 to-purple-600 hover:from-teal-400 hover:to-purple-500 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 shadow-lg shadow-teal-500/20"
                            >
                                {isLoading ? <><LoaderIcon /> Generating...</> : 'Generate Audio'}
                            </button>

                            {error && <p className="text-red-400 text-center mt-4 bg-red-400/10 py-2 rounded-lg border border-red-400/20">{error}</p>}
                        
                            {audioUrl && (
                                <div className="mt-6 bg-slate-800/50 rounded-2xl p-4 flex items-center justify-between gap-4 border border-teal-500/30 shadow-lg shadow-teal-500/5">
                                    <audio ref={audioRef} src={audioUrl} controls className="w-full custom-audio" />
                                    <a
                                        href={audioUrl}
                                        download="ai_speech.wav"
                                        className="flex-shrink-0 bg-slate-700 hover:bg-slate-600 text-white p-3 rounded-full transition-colors"
                                        aria-label="Download audio"
                                    >
                                        <DownloadIcon />
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

const SettingsCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
        <h3 className="text-lg font-semibold text-slate-300 mb-4">{title}</h3>
        {children}
    </div>
);

const SegmentedControl: React.FC<{ options: Option[], selected: string, setSelected: (value: string) => void }> = ({ options, selected, setSelected }) => (
    <div className="w-full bg-slate-700 rounded-lg p-1 flex">
        {options.map(opt => (
            <button
                key={opt.value}
                onClick={() => setSelected(opt.value)}
                className={`w-full text-center text-sm font-semibold py-2 rounded-md transition-all duration-300 ${selected === opt.value ? 'bg-teal-500 text-white shadow' : 'text-slate-300 hover:bg-slate-600/50'}`}
            >
                {opt.label}
            </button>
        ))}
    </div>
);

interface VoiceButtonProps {
    label: string;
    icon: React.ComponentType;
    isActive: boolean;
    onClick: () => void;
    onPreview: () => void;
    isPreviewing: boolean;
}

const VoiceButton: React.FC<VoiceButtonProps> = ({ label, icon: Icon, isActive, onClick, onPreview, isPreviewing }) => (
    <div className="relative w-full">
        <button
            onClick={onClick}
            className={`w-full border-2 rounded-lg p-3 flex flex-col items-center justify-center gap-2 transition-all duration-300 ${isActive ? 'border-teal-400 bg-teal-500/20' : 'border-slate-700 hover:border-slate-500'}`}
        >
            <Icon />
            <span className="font-medium text-center text-sm">{label}</span>
        </button>
        <button
            onClick={(e) => { e.stopPropagation(); onPreview(); }}
            disabled={isPreviewing}
            className="absolute top-2 right-2 p-1.5 bg-slate-600/50 hover:bg-slate-500/50 rounded-full text-slate-300 transition-colors disabled:opacity-50 disabled:cursor-wait"
            aria-label={`Preview ${label} voice`}
        >
            {isPreviewing ? <LoaderIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4" />}
        </button>
    </div>
);

export default App;
