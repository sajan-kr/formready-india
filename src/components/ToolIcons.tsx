import {
  CheckSquare,
  Combine,
  Crop,
  FileDown,
  FileImage,
  ImageDown,
  PenTool,
  RefreshCw,
  Scissors,
  type LucideProps,
} from 'lucide-react';
import type { ToolId } from '../data/types';

export function ToolIcon({ id, ...props }: { id: ToolId } & LucideProps) {
  switch (id) {
    case 'photo-resizer':
      return <Crop {...props} />;
    case 'signature-resizer':
      return <PenTool {...props} />;
    case 'image-compressor':
      return <ImageDown {...props} />;
    case 'image-converter':
      return <RefreshCw {...props} />;
    case 'pdf-compressor':
      return <FileDown {...props} />;
    case 'pdf-merger':
      return <Combine {...props} />;
    case 'pdf-splitter':
      return <Scissors {...props} />;
    case 'image-to-pdf':
      return <FileImage {...props} />;
    case 'document-checklist':
    default:
      return <CheckSquare {...props} />;
  }
}
