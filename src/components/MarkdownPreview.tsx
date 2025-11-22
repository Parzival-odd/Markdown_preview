import { Eye } from 'lucide-react';
import { parseMarkdown } from '../utils/markdown';

interface MarkdownPreviewProps {
  markdown: string;
}

export function MarkdownPreview({ markdown }: MarkdownPreviewProps) {
  const html = parseMarkdown(markdown);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 px-4 py-3 bg-white border-b border-gray-200">
        <Eye className="w-5 h-5 text-green-600" />
        <h2 className="text-lg font-semibold text-gray-800">Preview</h2>
      </div>
      <div
        className="flex-1 w-full p-4 overflow-y-auto bg-white prose prose-sm max-w-none"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
