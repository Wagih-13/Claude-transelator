# Quick Reference & Use Cases

## 🎯 Common Use Cases

### Use Case 1: AI-Generated Technical Documentation

**Input (from Claude):**

````
شرح Python:

Python هي لغة برمجة قوية. استخدم `import os` للوصول للملفات.

```python
import os
files = os.listdir('.')
for file in files:
    print(file)
````

هذا الكود يطبع أسماء الملفات في المجلد الحالي.

```

**Output (formatted):**
- Arabic text properly right-aligned ✓
- `import os` and variable names isolated ✓
- Code block fully LTR ✓
- Proper font rendering ✓

### Use Case 2: Research Notes with Mixed References

**Input:**
```

ملاحظات البحث - Investigation of Climate Change

المصادر الرئيسية:

- IPCC Report 2023 متاح على https://www.ipcc.ch
- Study من "Nature" journal
- Research بواسطة climate_scientists@example.com

النتائج:

```

**Output:**
- URLs properly formatted as clickable links ✓
- Email addresses recognized ✓
- Organization names (IPCC, Nature) isolated ✓
- Clean, readable structure ✓

### Use Case 3: API Documentation

**Input:**
```

# REST API Endpoint

**Path:** `/api/v1/users/{userId}`

**Method:** GET

**Parameters:**

- userId (string): User identifier

**Response:**

```json
{
  "id": "user123",
  "name": "أحمد محمد",
  "email": "user@example.com"
}
```

**Status Codes:**

- 200: Success
- 404: Not Found

````

**Output:**
- Headings and structure preserved ✓
- JSON code block with proper formatting ✓
- Arabic names within JSON isolated correctly ✓
- Status code list properly formatted ✓

## 📋 Keyboard Shortcuts (Future Enhancement)

| Shortcut | Action |
|----------|--------|
| `Cmd/Ctrl + B` | **Bold** selected text |
| `Cmd/Ctrl + I` | *Italicize* selected text |
| `Cmd/Ctrl + K` | Insert link |
| `Cmd/Ctrl + Shift + C` | Copy formatted |
| `Cmd/Ctrl + Shift + V` | Paste & format |

## 🎨 Styling Quick Reference

### Text Formatting in Markdown

```markdown
**Bold text** → 𝐁𝐨𝐥𝐝
*Italic text* → 𝘐𝘵𝘢𝘭𝘪𝘤
~~Strikethrough~~ → ~~Strikethrough~~
`code` → Monospace code
````

### Headings

```markdown
# Level 1 - 32px, Bold

## Level 2 - 28px, Bold

### Level 3 - 24px, Bold
```

### Lists

```markdown
- Unordered item 1
- Unordered item 2
  - Nested item

1. Ordered item 1
2. Ordered item 2
```

### Code Blocks

\`\`\`javascript
// Language-specific highlighting
console.log("Hello World");
\`\`\`

\`\`\`bash

# Bash commands

npm install react
\`\`\`

\`\`\`python

# Python code

def hello():
print("Hello")
\`\`\`

## 🔧 Configuration Quick Start

### Change Theme Colors

**app/page.tsx**

```typescript
// Change button colors
className = "bg-purple-500 hover:bg-purple-600"; // Paste button
className = "bg-green-500 hover:bg-green-600"; // Copy button
className = "bg-orange-500 hover:bg-orange-600"; // Clear button
```

### Change Fonts

**app/layout.tsx**

```typescript
// Switch to different Arabic font
import { Scheherazade } from "next/font/google";

const scheherazade = Scheherazade({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "700"],
});
```

### Enable/Disable Features

**components/BidiTextFormatter.tsx**

```typescript
// Disable code highlighting
// Comment out: <code>{inline ? "..." : "..."}</code>

// Enable different Bidi strategy
// Change: unicode-bidi: 'isolate'
// To:     unicode-bidi: 'bidi-override'
```

## 📊 Regex Pattern Reference

### Current LTR Detection Pattern

```regex
[a-zA-Z0-9`\-_./:()\[\]{}@#$%&*+\-=<>!?'"~,;.|\\]+
```

**Matches:**

- Letters: a-z, A-Z
- Numbers: 0-9
- Symbols: All common programming & punctuation marks
- URLs, emails, code snippets

### Extended Patterns

**With Currency Symbols:**

```regex
[a-zA-Z0-9`\-_./:()\[\]{}@#$%&*+\-=<>!?'"~,;.|\\€¥£]+
```

**With Emoji:**

```regex
[a-zA-Z0-9`\-_./:()\[\]{}@#$%&*+\-=<>!?'"~,;.|\\😀-🙏]+
```

## 🧪 Testing Examples

### Test 1: Mixed Language Paragraphs

```
هذا نص عربي يحتوي على كلمات إنجليزية مثل "hello" و "world" و يجب أن يكون مقروءا بسهولة.
```

### Test 2: Code Snippets

```
تثبيت المكتبة: `npm install react-markdown`
أو استخدم: `yarn add react-markdown`
```

### Test 3: Links and Emails

```
تواصل معنا عبر:
- الموقع: https://example.com
- البريد: contact@example.com
- GitHub: https://github.com/username
```

### Test 4: Full Markdown

```markdown
# العنوان الرئيسي

هذا مثال يحتوي على **نصوص غامقة** و _نصوص مائلة_.

## القسم الثاني

- النقطة الأولى
- النقطة الثانية مع `code`

> اقتباس من مصدر مهم

\`\`\`python
def arabic_function():
return "نصوص عربية"
\`\`\`
```

### Test 5: Complex Structure

```markdown
# دليل التثبيت

## المتطلبات الأساسية

| المتطلب | الإصدار | الملاحظات       |
| ------- | ------- | --------------- |
| Node.js | 18+     | من nodejs.org   |
| npm     | 9+      | يأتي مع Node.js |

## خطوات التثبيت

1. Download من https://nodejs.org
2. Install باتباع التعليمات
3. تحقق: `node --version`

## استكشاف الأخطاء

إذا واجهت مشاكل، جرب:

- `npm cache clean --force`
- `npm install` من جديد
- تحقق من رسائل الخطأ
```

## 🚀 Performance Tips

### For Large Documents

```typescript
// Implement lazy rendering
<BidiTextFormatter
  text={largeText}
  maxVisibleLines={50}
/>
```

### For Multiple Inputs

```typescript
// Batch process
const formatMultiple = (texts: string[]) => {
  return texts.map((text, idx) => (
    <BidiTextFormatter key={idx} text={text} />
  ));
};
```

### Memory Optimization

```typescript
// Clear input after saving
const handleSave = async () => {
  await saveToDatabase(inputText);
  setInputText(""); // Free memory
};
```

## 🐛 Common Patterns to Debug

### Pattern 1: Incorrect RTL Alignment

**Problem:** Text aligns left instead of right

```typescript
// Check: dir attribute is set to "rtl"
// Solution: Add dir="rtl" to parent container
<div dir="rtl">{content}</div>
```

### Pattern 2: Code Gets Reformatted

**Problem:** Inline code changes order

```typescript
// Check: unicode-bidi: isolate is applied
// Solution: Ensure BidiIsolatedSpan wraps code
<span dir="ltr" style={{ unicodeBidi: 'isolate' }}>
  {code}
</span>
```

### Pattern 3: Links Don't Work

**Problem:** Links don't trigger navigation

```typescript
// Check: href attribute is correct
// Solution: Verify URL syntax and encoding
<a href="https://example.com" target="_blank">
  Link text
</a>
```

## 📱 Mobile Optimization Checklist

- [ ] Touch-friendly button sizes (min 44x44px)
- [ ] Readable font size (min 16px)
- [ ] Proper viewport meta tag
- [ ] Landscape orientation support
- [ ] Touch-friendly form inputs
- [ ] No pinch-zoom issues

## ♿ Accessibility Checklist

- [ ] ARIA labels on inputs
- [ ] Keyboard navigation support
- [ ] Color contrast ratios (4.5:1 minimum)
- [ ] Alt text for images
- [ ] Semantic HTML structure
- [ ] Focus indicators visible

## 🔐 Security Considerations

- ✅ **Input Sanitization**: React auto-escapes HTML
- ✅ **XSS Prevention**: Markdown parser escapes dangerous content
- ⚠️ **User Data**: Implement HTTPS for clipboard access
- ⚠️ **Storage**: Hash sensitive data if persisting

## 📈 Monitoring Metrics

Track these for optimization:

```javascript
// Performance
- Initial load time
- Text formatting time
- Memory usage

// User behavior
- Average text length
- Feature usage (Paste/Copy/Clear)
- Error frequency

// Quality
- Formatting accuracy
- Browser compatibility
- Mobile usage %
```

---

**Quick Start:** Open http://localhost:3000 and start formatting! 🚀

For detailed configuration, see [ADVANCED-CONFIG.md](ADVANCED-CONFIG.md)
For full documentation, see [DOCUMENTATION.md](DOCUMENTATION.md)
