import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { ImageArea } from './components/ImageArea';
import { ApiKeySelector } from './components/ApiKeySelector';
import { RenderConfig, GenerationState } from './types';
import { DEFAULT_CONFIG } from './constants';
import { generateRender } from './services/geminiService';
import { Layers } from 'lucide-react';

function App() {
  const [config, setConfig] = useState<RenderConfig>(DEFAULT_CONFIG);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [generationState, setGenerationState] = useState<GenerationState>({
    isGenerating: false,
    progress: 0,
    error: null
  });

  // Check for API key on mount
  useEffect(() => {
    const checkKey = async () => {
      const aistudio = (window as any).aistudio;
      if (aistudio && aistudio.hasSelectedApiKey) {
        const hasKey = await aistudio.hasSelectedApiKey();
        setHasApiKey(hasKey);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    const aistudio = (window as any).aistudio;
    if (aistudio && aistudio.openSelectKey) {
      await aistudio.openSelectKey();
      // Assume success after dialog closes (race condition mitigation per instructions)
      setHasApiKey(true);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setOriginalImage(event.target.result as string);
          setGeneratedImage(null); // Clear previous render
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClear = () => {
    setOriginalImage(null);
    setGeneratedImage(null);
    setGenerationState({ isGenerating: false, progress: 0, error: null });
  };

  const handleGenerate = async () => {
    if (!originalImage || !hasApiKey) return;

    setGenerationState({ isGenerating: true, progress: 10, error: null });

    try {
      const resultImage = await generateRender(originalImage, config);
      setGeneratedImage(resultImage);
      setGenerationState({ isGenerating: false, progress: 100, error: null });
    } catch (error: any) {
      console.error("Generation failed", error);
      
      // If error is about missing key, update state
      if (error.message.includes("API Key")) {
         setHasApiKey(false);
      }

      setGenerationState({ 
        isGenerating: false, 
        progress: 0, 
        error: error.message || "Failed to generate image. Please try again." 
      });
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-200 overflow-hidden font-sans">
      {/* Mobile Overlay for Small Screens (Simple check) */}
      <div className="lg:hidden fixed inset-0 z-50 bg-slate-950 flex items-center justify-center p-8 text-center">
        <p>Please use a desktop device for the full architectural rendering experience.</p>
      </div>

      <Sidebar 
        config={config} 
        onConfigChange={setConfig} 
        isGenerating={generationState.isGenerating}
        onGenerate={handleGenerate}
        hasImage={!!originalImage}
      />

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-8">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg shadow-lg">
                    <Layers size={20} className="text-white" />
                </div>
                <h1 className="text-xl font-bold text-white tracking-tight">
                    Gemini <span className="text-blue-400 font-light">ArchRender</span>
                </h1>
            </div>
            {/* Simple status indicator or link */}
            <div className="text-xs text-slate-500 font-mono">
                Model: gemini-3-pro-image-preview
            </div>
        </header>

        {/* API Key Banner / Warning if not set */}
        {!hasApiKey && (
           <div className="p-4 bg-slate-950 border-b border-slate-800">
             <div className="max-w-4xl mx-auto">
                <ApiKeySelector hasKey={hasApiKey} onSelectKey={handleSelectKey} />
             </div>
           </div>
        )}

        {/* Error Banner */}
        {generationState.error && (
            <div className="bg-red-500/10 border-b border-red-500/20 px-8 py-3 text-red-400 text-sm flex items-center justify-between">
                <span>{generationState.error}</span>
                <button 
                  onClick={() => setGenerationState(prev => ({...prev, error: null}))}
                  className="hover:text-white"
                >
                    Dismiss
                </button>
            </div>
        )}

        <div className="flex-1 overflow-hidden relative">
            {/* Blocker if no key */}
            {!hasApiKey && !originalImage && (
                <div className="absolute inset-0 z-10 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center max-w-md p-6">
                        <h2 className="text-2xl font-bold text-white mb-2">Authentication Required</h2>
                        <p className="text-slate-400 mb-6">Please select a paid API key to unlock the professional rendering engine.</p>
                        <button 
                            onClick={handleSelectKey}
                            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-lg shadow-blue-900/20"
                        >
                            Connect Google Cloud Project
                        </button>
                    </div>
                </div>
            )}
            
            <ImageArea 
                originalImage={originalImage}
                generatedImage={generatedImage}
                onImageUpload={handleImageUpload}
                onClear={handleClear}
            />
        </div>
      </main>
    </div>
  );
}

export default App;
