import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, AlertCircle, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface FileUploaderProps {
  onTextExtracted: (text: string, fileName: string) => void;
  onExtractionStart: () => void;
  onExtractionError: (error: string) => void;
  isExtracting: boolean;
}

import { extractTextFromFile } from '../services/fileService';

export const FileUploader: React.FC<FileUploaderProps> = ({
  onTextExtracted,
  onExtractionStart,
  onExtractionError,
  isExtracting,
}) => {
  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;

    const file = acceptedFiles[0];
    onExtractionStart();

    try {
      const text = await extractTextFromFile(file);
      onTextExtracted(text, file.name);
    } catch (error) {
      onExtractionError(error instanceof Error ? error.message : 'Failed to extract text');
    }
  }, [onTextExtracted, onExtractionStart, onExtractionError]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/plain': ['.txt'],
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    multiple: false,
    disabled: isExtracting,
  } as any);

  return (
    <div
      {...getRootProps()}
      className={cn(
        "relative group cursor-pointer rounded-2xl border-2 border-dashed p-8 transition-all duration-300",
        isDragActive ? "border-indigo-500 bg-indigo-50/50" : "border-slate-200 hover:border-indigo-400 hover:bg-slate-50/50",
        isExtracting && "opacity-50 cursor-not-allowed"
      )}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <div className={cn(
          "p-4 rounded-full transition-colors duration-300",
          isDragActive ? "bg-indigo-100 text-indigo-600" : "bg-slate-100 text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-500"
        )}>
          {isExtracting ? (
            <Loader2 className="w-8 h-8 animate-spin" />
          ) : (
            <Upload className="w-8 h-8" />
          )}
        </div>
        <div>
          <p className="text-lg font-medium text-slate-900">
            {isDragActive ? "Drop the file here" : "Upload a document"}
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Support for PDF, DOCX, and TXT files
          </p>
        </div>
      </div>
    </div>
  );
};
