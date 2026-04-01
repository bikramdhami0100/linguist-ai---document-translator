import React from 'react';
import { Trash2, FileText, Info } from 'lucide-react';
import { cn } from '../lib/utils';

interface SourcePanelProps {
  text: string;
  onChange: (text: string) => void;
  onClear: () => void;
  onLoadDemo: () => void;
  fileName?: string;
  charLimit: number;
}

export const SourcePanel: React.FC<SourcePanelProps> = ({
  text,
  onChange,
  onClear,
  onLoadDemo,
  fileName,
  charLimit,
}) => {
  const charCount = text.length;
  const isOverLimit = charCount > charLimit;

  return (
    <div className="flex flex-col h-full space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
            <FileText className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-semibold text-slate-900">Source Text</h2>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={onLoadDemo}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 px-3 py-1.5 rounded-md transition-colors"
          >
            Load Demo
          </button>
          <button
            onClick={onClear}
            className="text-xs font-medium text-slate-500 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-md transition-colors flex items-center"
          >
            <Trash2 className="w-3.5 h-3.5 mr-1" />
            Clear
          </button>
        </div>
      </div>

      {fileName && (
        <div className="flex items-center text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-md border border-slate-100">
          <Info className="w-3.5 h-3.5 mr-1.5 text-indigo-500" />
          Extracted from: <span className="font-medium text-slate-700 ml-1">{fileName}</span>
        </div>
      )}

      <div className="relative flex-1 group">
        <textarea
          value={text}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste your text here or upload a document..."
          className={cn(
            "w-full h-[400px] p-4 rounded-xl border-2 bg-white text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-4 transition-all resize-none",
            isOverLimit 
              ? "border-red-200 focus:border-red-500 focus:ring-red-50" 
              : "border-slate-100 focus:border-indigo-500 focus:ring-indigo-50"
          )}
        />
        <div className={cn(
          "absolute bottom-4 right-4 px-2 py-1 rounded text-[10px] font-bold tracking-wider uppercase",
          isOverLimit ? "bg-red-100 text-red-600" : "bg-slate-100 text-slate-500"
        )}>
          {charCount.toLocaleString()} / {charLimit.toLocaleString()}
        </div>
      </div>

      {isOverLimit && (
        <p className="text-xs text-red-500 flex items-center">
          <AlertCircle className="w-3.5 h-3.5 mr-1" />
          Text exceeds {charLimit} characters. It will be truncated during translation.
        </p>
      )}
    </div>
  );
};

import { AlertCircle } from 'lucide-react';
