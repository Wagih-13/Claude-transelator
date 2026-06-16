# Claude Translator - Bidirectional Text Formatter

A modern Next.js web application that solves the bidirectional (Bidi) text rendering issue for AI-generated content mixing Arabic and English text.

## 🎯 Problem Solved

When copying text from Claude AI that contains mixed Arabic and English content, the bidirectional text algorithm can cause English words to scramble the sentence structure. For example:

**Before:** `محمد goes to school يذهب إلى المدرسة`  
**After:** `محمد` [isolated LTR] `goes to school` [isolated LTR] `يذهب إلى المدرسة`

## ✨ Features

### Core Features

- **Bidi Isolation**: Automatically detects and wraps English/LTR content with `unicode-bidi: isolate`
- **Markdown Support**: Full support for Markdown syntax with GitHub Flavored Markdown (GFM)
- **Arabic Typography**: Beautiful Cairo font for optimal Arabic text rendering
- **Responsive Design**: Two-pane layout on desktop, stacked on mobile
- **Dark Mode**: Full dark theme support

### Interactive Controls

- **Paste**: Quickly paste text from clipboard
- **Copy**: Export formatted text
- **Clear**: Reset the input area

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# Navigate to http://localhost:3000
```

### Building for Production

```bash
npm run build
npm run start
```

## 🏗️ Project Structure

```
claude-transelator/
├── app/
│   ├── layout.tsx          # Root layout with Arabic fonts
│   ├── page.tsx            # Main page with two-pane interface
│   └── globals.css         # Global styles
├── components/
│   └── BidiTextFormatter.tsx  # Bidi text processing & rendering
├── package.json            # Dependencies
└── tsconfig.json          # TypeScript config
```

## 🔧 How It Works

### BidiTextFormatter Component

The core component handles:

1. **Text Parsing**: Uses regex to identify LTR content (English, numbers, code)
   - Pattern: `/[a-zA-Z0-9\`\-\_./:()\[\]{}@#$%&\*+\-=<>!?'"~,;.|\\]+/g`

2. **Isolation Wrapping**: Each LTR segment is wrapped in a `<span>` with:

   ```typescript
   dir="ltr"
   unicode-bidi: isolate
   display: inline-block
   ```

3. **Markdown Rendering**: Custom component renderers for all Markdown elements
   - Paragraphs: Right-aligned with RTL directionality
   - Code blocks: LTR with monospace font
   - Links: Proper bidirectional handling
   - Lists: RTL-aligned with proper markers

### Markdown Components

The formatter provides custom renderers for:

- Headings (h1-h3)
- Paragraphs
- Lists (ordered & unordered)
- Code (inline & blocks)
- Blockquotes
- Tables
- Strong/Emphasis text
- Links

## 📝 Example Usage

### Input Text

```markdown
مرحبا بك في Claude Translator. هذا التطبيق يحل مشكلة النصوص ثنائية الاتجاه.

## الميزات الرئيسية

يدعم التطبيق الميزات التالية:

- `console.log("Hello")` للأكواد
- https://example.com للروابط
- جميع تنسيقات Markdown
```

### Output Rendering

The output properly isolates:

- English words in blue highlighted boxes
- Code snippets with monospace font
- URLs with proper link styling
- Arabic text remains right-aligned and readable

## 🎨 Styling Features

### Tailwind CSS Classes

- **Input Area**: Bordered textarea with focus states
- **Output Area**: Rounded container with proper spacing
- **Buttons**: Color-coded (Blue: Paste, Gray: Copy, Red: Clear)
- **Text Highlighting**: English text gets blue background (`bg-blue-50`)
- **Code Styling**: Monospace font with gray background

### Dark Mode Support

- Full dark theme with `dark:` prefixes
- Optimized color contrast for readability
- Automatic detection via system preferences

## 🌍 Language Support

### Included Fonts

- **Cairo**: Professional Arabic font with multiple weights (400, 600, 700)
- **JetBrains Mono**: Monospace font for code
- **Geist**: Modern sans-serif for UI elements

## 🔐 Key Technical Decisions

1. **`unicode-bidi: isolate`**: Prevents LTR text from affecting RTL context
2. **`display: inline-block`**: Ensures proper spacing without breaking flow
3. **Client-side rendering**: All processing happens in the browser
4. **React Markdown**: Flexible markdown parsing with custom renderers
5. **CSS-in-JS with Tailwind**: Maintainable and responsive styling

## 📱 Responsive Behavior

### Desktop (lg breakpoint)

- Two-pane side-by-side layout
- Full width utilization
- Horizontal scrolling for long content

### Mobile

- Single column stacked layout
- Full width input and output
- Touch-friendly buttons
- Optimized tap targets

## 🚀 Performance Optimizations

- Memoized component renderers
- Efficient regex-based text parsing
- Streaming markdown parsing
- Optimized re-renders with React hooks

## 🐛 Troubleshooting

### Text Not Displaying Correctly?

- Ensure your browser supports RTL text
- Try clearing cache and reloading
- Check that Arabic fonts are properly loaded

### English Words Still Scrambled?

- The formatter may miss unusual Unicode characters
- Extend the regex pattern in `BidiTextFormatter.tsx` if needed

### Performance Issues?

- For very large texts (>100KB), consider chunking
- Use the Copy button to export formatted text separately

## 📚 Dependencies

```json
{
  "react": "19.2.4",
  "react-dom": "19.2.4",
  "next": "16.2.9",
  "tailwindcss": "^4",
  "react-markdown": "^9.0.0",
  "remark-gfm": "^4.0.0"
}
```

## 🤝 Contributing

To extend the formatter:

1. Edit the `LTR_PATTERN` regex in `BidiTextFormatter.tsx` to detect more characters
2. Add custom component renderers for new Markdown elements
3. Modify the `processBidiText` function for different isolation strategies

## 📄 License

MIT License - Feel free to use for personal and commercial projects.

## 🎓 Learning Resources

- [CSS Writing Modes](https://developer.mozilla.org/en-US/docs/Web/CSS/writing-mode)
- [Unicode Bidi Algorithm](https://unicode.org/reports/tr9/)
- [React Markdown](https://github.com/remarkjs/react-markdown)
- [Tailwind CSS](https://tailwindcss.com)

## 💡 Future Enhancements

- [ ] Add preset themes (light/dark/high contrast)
- [ ] Export as PDF with preserved formatting
- [ ] Batch processing for multiple files
- [ ] Custom Bidi isolation settings
- [ ] Translation features beyond formatting
- [ ] Real-time collaboration support
