import React from 'react';
import { Copy, Check, Sparkles, Globe, AlertTriangle, Loader2 } from 'lucide-react';
import { TranslationResult } from '../types';
import { cn } from '../lib/utils';

interface TranslationPanelProps {
  result: TranslationResult | null;
  isLoading: boolean;
  error: string | null;
}

export const TranslationPanel: React.FC<TranslationPanelProps> = ({
  result,
  isLoading,
  error,
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (result?.text) {
      navigator.clipboard.writeText(result.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col h-full space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-sky-100 text-sky-600 rounded-lg">
            <Globe className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-semibold text-slate-900">Translation</h2>
        </div>
        {result && !isLoading && (
          <button
            onClick={handleCopy}
            className={cn(
              "flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all",
              copied 
                ? "bg-green-50 text-green-600" 
                : "bg-slate-50 text-slate-600 hover:bg-slate-100"
            )}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        )}
      </div>

      <div className="relative flex-1 group">
        <div className={cn(
          "w-full h-[400px] p-4 rounded-xl border-2 bg-slate-50/50 text-slate-800 overflow-y-auto transition-all",
          isLoading ? "border-indigo-100" : "border-slate-100"
        )}>
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-full space-y-4 text-slate-400">
              <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
              <p className="text-sm font-medium animate-pulse">Translating your document...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center h-full space-y-3 text-center p-6">
              <div className="p-3 bg-red-50 text-red-500 rounded-full">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <p className="text-sm font-medium text-slate-900">{error}</p>
              <p className="text-xs text-slate-500">Please try again or check your connection.</p>
            </div>
          ) : result ? (
            <div className="space-y-4">
              <div className="whitespace-pre-wrap leading-relaxed">
                {result.text}
              </div>
              
              <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-2">
                {result.service === 'gemini' ? (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700 uppercase tracking-wider">
                    <Sparkles className="w-3 h-3 mr-1" />
                    Gemini AI
                  </span>
                ) : (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700 uppercase tracking-wider">
                    <Globe className="w-3 h-3 mr-1" />
                    MyMemory Fallback
                  </span>
                )}
                
                {result.isTruncated && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-700 uppercase tracking-wider">
                    <AlertTriangle className="w-3 h-3 mr-1" />
                    Truncated
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-2">
              <Globe className="w-12 h-12 opacity-10" />
              <p className="text-sm italic">Translation will appear here</p>
            </div>
          )}
        </div>
      </div>

      {result?.isTruncated && (
        <p className="text-[10px] text-slate-500 italic">
          Note: Text was truncated to 2,000 characters for optimal performance.
        </p>
      )}
    </div>
  );
};
