import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Languages, FileText, ArrowRight, AlertCircle, Github } from 'lucide-react';
import { FileUploader } from './components/FileUploader';
import { SourcePanel } from './components/SourcePanel';
import { LanguageSelector } from './components/LanguageSelector';
import { TranslationPanel } from './components/TranslationPanel';
import { LANGUAGES, TranslationResult } from './types';
import { translateText } from './services/translationService';
import { cn } from './lib/utils';

const CHAR_LIMIT = 2000;

const DEMO_TEXT = `Artificial intelligence is transforming the way we interact with technology and each other. From large language models that can write poetry and code to computer vision systems that can diagnose diseases, the potential applications are vast. However, as we embrace these advancements, we must also consider the ethical implications, ensuring that AI is developed and deployed in a way that is fair, transparent, and beneficial to all of humanity.`;

export default function App() {
  const [sourceText, setSourceText] = useState('');
  const [translatedResult, setTranslatedResult] = useState<TranslationResult | null>(null);
  const [targetLang, setTargetLang] = useState('ne');
  const [fileName, setFileName] = useState<string | undefined>();
  
  const [isExtracting, setIsExtracting] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [extractionError, setExtractionError] = useState<string | null>(null);

  const handleTextExtracted = (text: string, name: string) => {
    setSourceText(text);
    setFileName(name);
    setIsExtracting(false);
    setExtractionError(null);
  };

  const handleTranslate = async () => {
    if (!sourceText.trim()) return;

    setIsTranslating(true);
    setError(null);
    
    try {
      const langName = LANGUAGES.find(l => l.code === targetLang)?.name || 'Target Language';
      const result = await translateText(sourceText, targetLang, langName);
      setTranslatedResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsTranslating(false);
    }
  };

  const handleClear = () => {
    setSourceText('');
    setTranslatedResult(null);
    setFileName(undefined);
    setError(null);
    setExtractionError(null);
  };

  const handleLoadDemo = () => {
    setSourceText(DEMO_TEXT);
    setFileName('demo-sample.txt');
    setTranslatedResult(null);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <Languages className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">Linguist AI</h1>
              <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest leading-none">Powered by Gemini</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center space-x-6 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-indigo-600 transition-colors">How it works</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">API</a>
            <button className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-all shadow-sm">
              Sign In
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Controls & Upload */}
          <div className="lg:col-span-4 space-y-8">
            <section className="space-y-4">
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-slate-900">Translate Documents</h2>
                <p className="text-slate-500 text-sm">Upload your files and get instant high-quality translations.</p>
              </div>
              
              <FileUploader 
                onTextExtracted={handleTextExtracted}
                onExtractionStart={() => setIsExtracting(true)}
                onExtractionError={(err) => {
                  setExtractionError(err);
                  setIsExtracting(false);
                }}
                isExtracting={isExtracting}
              />

              {extractionError && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 bg-red-50 border border-red-100 rounded-xl flex items-start space-x-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-red-600 font-medium">{extractionError}</p>
                </motion.div>
              )}
            </section>

            <section className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-6">
              <LanguageSelector 
                selectedLanguage={targetLang}
                onLanguageChange={setTargetLang}
              />

              <button
                onClick={handleTranslate}
                disabled={!sourceText.trim() || isTranslating || isExtracting}
                className={cn(
                  "w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center space-x-2",
                  !sourceText.trim() || isTranslating || isExtracting
                    ? "bg-slate-200 cursor-not-allowed shadow-none"
                    : "bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-200 active:scale-[0.98]"
                )}
              >
                {isTranslating ? (
                  <>
                    <Sparkles className="w-5 h-5 animate-pulse" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>Translate Now</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </section>

            <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100">
              <h3 className="text-sm font-bold text-indigo-900 mb-2 flex items-center">
                <Sparkles className="w-4 h-4 mr-2" />
                Pro Tip
              </h3>
              <p className="text-xs text-indigo-700 leading-relaxed">
                Gemini AI works best with clear context. Try to upload clean documents for the most accurate results.
              </p>
            </div>
          </div>

          {/* Right Column: Editor & Result */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
                <div className="p-6 sm:p-8">
                  <SourcePanel 
                    text={sourceText}
                    onChange={setSourceText}
                    onClear={handleClear}
                    onLoadDemo={handleLoadDemo}
                    fileName={fileName}
                    charLimit={CHAR_LIMIT}
                  />
                </div>
                <div className="p-6 sm:p-8 bg-slate-50/30">
                  <TranslationPanel 
                    result={translatedResult}
                    isLoading={isTranslating}
                    error={error}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-4 py-12 border-t border-slate-100">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2 text-slate-400">
            <Languages className="w-5 h-5" />
            <span className="text-sm font-medium">© 2026 Linguist AI. Built with Gemini.</span>
          </div>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">Privacy</a>
            <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">Terms</a>
            <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
