import { Download, Copy, Trash2, FileCode } from 'lucide-react';

interface ToolbarProps {
  onCopy: () => void;
  onClear: () => void;
  onDownload: () => void;
}

export function Toolbar({ onCopy, onClear, onDownload }: ToolbarProps) {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center gap-3">
        <FileCode className="w-8 h-8 text-blue-600" />
        <h1 className="text-2xl font-bold text-gray-900">Markdown Previewer</h1>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onCopy}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <Copy className="w-4 h-4" />
          Copy HTML
        </button>
        <button
          onClick={onDownload}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download
        </button>
        <button
          onClick={onClear}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-white border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          Clear
        </button>
      </div>
    </div>
  );
}
