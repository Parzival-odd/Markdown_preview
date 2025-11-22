import { useState } from 'react';
import { MarkdownEditor } from './components/MarkdownEditor';
import { MarkdownPreview } from './components/MarkdownPreview';
import { Toolbar } from './components/Toolbar';
import { parseMarkdown } from './utils/markdown';

const INITIAL_MARKDOWN = `# Welcome to Markdown Previewer

## Features
- **Real-time preview** of your markdown
- Clean and intuitive interface
- Export to HTML

## Try it out!

### Formatting Examples

**Bold text** and *italic text* and ***bold italic***

> This is a blockquote. You can use it for important notes or citations.

### Lists

- Item one
- Item two
- Item three

### Code

Use \`inline code\` for short snippets.

### Links

[Visit Example](https://example.com)

---

Start editing to see the magic happen!`;

function App() {
  const [markdown, setMarkdown] = useState(INITIAL_MARKDOWN);

  const handleCopy = () => {
    const html = parseMarkdown(markdown);
    navigator.clipboard.writeText(html);
  };

  const handleClear = () => {
    setMarkdown('');
  };

  const handleDownload = () => {
    const html = parseMarkdown(markdown);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'markdown-preview.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Toolbar onCopy={handleCopy} onClear={handleClear} onDownload={handleDownload} />
      <div className="flex flex-1 overflow-hidden">
        <div className="w-1/2 border-r border-gray-200 overflow-hidden">
          <MarkdownEditor value={markdown} onChange={setMarkdown} />
        </div>
        <div className="w-1/2 overflow-hidden">
          <MarkdownPreview markdown={markdown} />
        </div>
      </div>
    </div>
  );
}

export default App;
