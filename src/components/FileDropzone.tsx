import { AlertCircle, Upload } from 'lucide-react';
import { useCallback, useState } from 'react';
import { useDropzone, type Accept, type FileRejection } from 'react-dropzone';
import { formatBytes } from '../utils/fileValidation';

interface FileDropzoneProps {
  accept: Accept;
  multiple?: boolean;
  maxSize: number;
  title: string;
  subtitle: string;
  formatsHint: string;
  disabled?: boolean;
  compact?: boolean;
  onFilesAccepted: (files: File[]) => void;
  onValidationError?: (message: string) => void;
}

export function FileDropzone({
  accept,
  multiple = false,
  maxSize,
  title,
  subtitle,
  formatsHint,
  disabled = false,
  compact = false,
  onFilesAccepted,
  onValidationError,
}: FileDropzoneProps) {
  const [localError, setLocalError] = useState<string | null>(null);

  const handleDrop = useCallback(
    (acceptedFiles: File[], rejections: FileRejection[]) => {
      if (rejections.length > 0) {
        const firstErr = rejections[0].errors[0];
        let message = 'The selected file could not be accepted.';
        if (firstErr?.code === 'file-too-large') {
          message = `File exceeds the ${formatBytes(maxSize)} maximum size limit.`;
        } else if (firstErr?.code === 'file-invalid-type') {
          message = `Unsupported file type. ${formatsHint}`;
        } else if (firstErr?.code === 'too-many-files') {
          message = 'Please select only one file for this tool.';
        }
        setLocalError(message);
        onValidationError?.(message);
        return;
      }

      if (acceptedFiles.length > 0) {
        setLocalError(null);
        onFilesAccepted(acceptedFiles);
      }
    },
    [formatsHint, maxSize, onFilesAccepted, onValidationError]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleDrop,
    accept,
    multiple,
    maxSize,
    disabled,
  });

  return (
    <div>
      <div
        {...getRootProps()}
        className={`group cursor-pointer rounded-2xl border-2 border-dashed text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2864DC] ${
          compact ? 'px-5 py-7' : 'px-6 py-11 sm:py-14'
        } ${
          isDragActive
            ? 'border-[#2864DC] bg-[#EEF4FF]'
            : localError
              ? 'border-red-300 bg-red-50/30 hover:border-red-400'
              : 'border-[#CBD5E1] bg-[#FAFBFC] hover:border-[#2864DC] hover:bg-[#EEF4FF]/40'
        } ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}
      >
        <input {...getInputProps()} />
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#E5EAF0] bg-white text-[#142B4A] shadow-xs transition-transform group-hover:-translate-y-0.5">
          <Upload className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="mt-4 font-display text-base font-semibold text-[#142B4A]">{title}</p>
        <p className="mt-1 text-sm text-[#64748B]">{subtitle}</p>
        <p className="mt-3 text-xs text-[#64748B]">{formatsHint}</p>
        <div className="mt-5">
          <span className="inline-flex items-center rounded-xl border border-[#E5EAF0] bg-white px-4 py-2 text-sm font-medium text-[#142B4A] transition-colors group-hover:border-[#142B4A]">
            Choose file from device
          </span>
        </div>
      </div>

      {localError && (
        <div
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{localError}</span>
        </div>
      )}
    </div>
  );
}
