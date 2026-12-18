import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { ToolId } from '../data/types';

interface PendingFileRecord {
  file: File;
  targetTool: ToolId;
}

interface PendingFileContextValue {
  setPendingFile: (file: File, targetTool: ToolId) => void;
  consumePendingFile: (toolId: ToolId) => File | null;
}

const PendingFileContext = createContext<PendingFileContextValue | null>(null);

export function PendingFileProvider({ children }: { children: ReactNode }) {
  const [pending, setPending] = useState<PendingFileRecord | null>(null);

  const setPendingFile = useCallback((file: File, targetTool: ToolId) => {
    setPending({ file, targetTool });
  }, []);

  const consumePendingFile = useCallback(
    (toolId: ToolId): File | null => {
      if (pending && pending.targetTool === toolId) {
        const file = pending.file;
        setPending(null);
        return file;
      }
      return null;
    },
    [pending]
  );

  return (
    <PendingFileContext.Provider value={{ setPendingFile, consumePendingFile }}>
      {children}
    </PendingFileContext.Provider>
  );
}

export function usePendingFile(): PendingFileContextValue {
  const ctx = useContext(PendingFileContext);
  if (!ctx) {
    throw new Error('usePendingFile must be used within a PendingFileProvider');
  }
  return ctx;
}
