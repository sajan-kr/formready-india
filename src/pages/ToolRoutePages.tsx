import { ToolPageLayout } from '../components/ToolPageLayout';
import { getToolById } from '../data/tools';
import { DocumentChecklistTool } from '../tools/DocumentChecklistTool';
import { ImageCompressorTool } from '../tools/ImageCompressorTool';
import { ImageConverterTool } from '../tools/ImageConverterTool';
import { ImageToPdfTool } from '../tools/ImageToPdfTool';
import { PdfCompressorTool } from '../tools/PdfCompressorTool';
import { PdfMergerTool } from '../tools/PdfMergerTool';
import { PdfSplitterTool } from '../tools/PdfSplitterTool';
import { PhotoResizerTool } from '../tools/PhotoResizerTool';
import { SignatureResizerTool } from '../tools/SignatureResizerTool';

export function PhotoResizerPage() {
  const tool = getToolById('photo-resizer')!;
  return (
    <ToolPageLayout tool={tool}>
      <PhotoResizerTool />
    </ToolPageLayout>
  );
}

export function SignatureResizerPage() {
  const tool = getToolById('signature-resizer')!;
  return (
    <ToolPageLayout tool={tool}>
      <SignatureResizerTool />
    </ToolPageLayout>
  );
}

export function ImageCompressorPage() {
  const tool = getToolById('image-compressor')!;
  return (
    <ToolPageLayout tool={tool}>
      <ImageCompressorTool />
    </ToolPageLayout>
  );
}

export function ImageConverterPage() {
  const tool = getToolById('image-converter')!;
  return (
    <ToolPageLayout tool={tool}>
      <ImageConverterTool />
    </ToolPageLayout>
  );
}

export function PdfCompressorPage() {
  const tool = getToolById('pdf-compressor')!;
  return (
    <ToolPageLayout tool={tool}>
      <PdfCompressorTool />
    </ToolPageLayout>
  );
}

export function PdfMergerPage() {
  const tool = getToolById('pdf-merger')!;
  return (
    <ToolPageLayout tool={tool}>
      <PdfMergerTool />
    </ToolPageLayout>
  );
}

export function PdfSplitterPage() {
  const tool = getToolById('pdf-splitter')!;
  return (
    <ToolPageLayout tool={tool}>
      <PdfSplitterTool />
    </ToolPageLayout>
  );
}

export function ImageToPdfPage() {
  const tool = getToolById('image-to-pdf')!;
  return (
    <ToolPageLayout tool={tool}>
      <ImageToPdfTool />
    </ToolPageLayout>
  );
}

export function DocumentChecklistPage() {
  const tool = getToolById('document-checklist')!;
  return (
    <ToolPageLayout tool={tool}>
      <DocumentChecklistTool />
    </ToolPageLayout>
  );
}
