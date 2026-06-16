# Advanced Configuration & Customization

## Extending the BidiTextFormatter

### Custom LTR Pattern Detection

Modify the regex pattern to detect additional characters or patterns:

```typescript
// Current pattern (in BidiTextFormatter.tsx)
const LTR_PATTERN = /[a-zA-Z0-9`\-_./:()\[\]{}@#$%&*+\-=<>!?'"~,;.|\\]+/g;

// Extended pattern for special symbols
const LTR_PATTERN_EXTENDED =
  /[a-zA-Z0-9`\-_./:()\[\]{}@#$%&*+\-=<>!?'"~,;.|\\©®™€$¥£]+/g;

// Pattern with emoji support
const LTR_PATTERN_WITH_EMOJI =
  /[a-zA-Z0-9`\-_./:()\[\]{}@#$%&*+\-=<>!?'"~,;.|\\😀-🙏]+/g;
```

### Custom Component Renderers

Add custom styling for specific Markdown elements:

```typescript
// In createBidiMarkdownComponents()
// Add custom list styling
const customListRenderer = {
  ul: ({ children }: any) => (
    <ul className="text-right mb-4 ml-6 list-none text-gray-700 dark:text-gray-300">
      {children}
    </ul>
  ),
  li: ({ children, checked }: any) => (
    <li className="mb-2 flex items-end justify-end gap-2">
      {typeof checked === 'boolean' && (
        <input
          type="checkbox"
          checked={checked}
          readOnly
          className="w-4 h-4"
        />
      )}
      <span>{children}</span>
    </li>
  ),
};
```

## Performance Tuning

### For Large Documents (>50KB)

```typescript
// Implement debounced rendering
import { useDeferredValue } from 'react';

const BidiTextFormatterOptimized = ({ text }: BidiFormatterProps) => {
  const deferredText = useDeferredValue(text);
  return <BidiTextFormatter text={deferredText} />;
};
```

### Memoized Text Processing

```typescript
const processBidiTextMemoized = useMemo(() => processBidiText(text), [text]);
```

## Styling Customization

### Tailwind Configuration (tailwind.config.ts)

```typescript
import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "bidi-blue": "#E8F1FF",
        "bidi-dark": "#1E293B",
      },
      fontFamily: {
        cairo: ["var(--font-cairo)"],
        mono: ["var(--font-jetbrains-mono)"],
      },
    },
  },
  plugins: [],
} satisfies Config;
```

## Integration Examples

### With External APIs

```typescript
// Save formatted text to database
const saveFortmattedText = async (text: string) => {
  const response = await fetch("/api/save-text", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content: text }),
  });
  return response.json();
};
```

### Export to Multiple Formats

```typescript
// Export as HTML
const exportAsHTML = (text: string) => {
  const html = `
    <!DOCTYPE html>
    <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <style>${getCSSStyles()}</style>
      </head>
      <body>${renderFormattedContent(text)}</body>
    </html>
  `;
  downloadFile("formatted-text.html", html);
};

// Export as Markdown
const exportAsMarkdown = (text: string) => {
  downloadFile("formatted-text.md", text);
};

// Export as PDF (requires additional library)
import html2pdf from "html2pdf.js";

const exportAsPDF = async (text: string) => {
  const element = document.getElementById("formatted-output");
  const options = {
    margin: 10,
    filename: "formatted-text.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { orientation: "portrait", unit: "mm", format: "a4" },
  };
  await html2pdf().set(options).from(element).save();
};
```

## Accessibility Improvements

### ARIA Labels

```typescript
<textarea
  aria-label="Raw text input for bidirectional text"
  aria-describedby="input-help"
  {...props}
/>

<div id="input-help" className="sr-only">
  Paste your Claude AI-generated text here with mixed Arabic and English content
</div>
```

### Keyboard Navigation

```typescript
const handleKeyboardShortcuts = (e: KeyboardEvent) => {
  if (e.ctrlKey || e.metaKey) {
    switch (e.key) {
      case "b":
        // Copy formatted text
        handleCopy();
        break;
      case "l":
        // Clear input
        handleClear();
        break;
      case "v":
        // Paste from clipboard
        handlePaste();
        break;
    }
  }
};
```

## Testing Strategy

### Unit Tests

```typescript
// tests/bidiFormatter.test.ts
import { render, screen } from '@testing-library/react';
import BidiTextFormatter from '@/components/BidiTextFormatter';

describe('BidiTextFormatter', () => {
  it('should isolate English text in Arabic content', () => {
    const text = 'مرحبا Hello العالم';
    render(<BidiTextFormatter text={text} />);

    const isolatedText = screen.getByText('Hello');
    expect(isolatedText).toHaveStyle('direction: ltr');
    expect(isolatedText).toHaveStyle('unicode-bidi: isolate');
  });

  it('should render markdown correctly', () => {
    const text = '# Header\n\nContent';
    render(<BidiTextFormatter text={text} />);

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });
});
```

### E2E Tests (Playwright)

```typescript
// e2e/bidi-formatter.spec.ts
import { test, expect } from "@playwright/test";

test.describe("Bidi Text Formatter", () => {
  test("should format mixed text correctly", async ({ page }) => {
    await page.goto("http://localhost:3000");

    const textarea = page.locator("textarea");
    await textarea.fill("مرحبا Hello");

    const output = page.locator('[dir="rtl"]');
    const isolatedLTR = page.locator('span[dir="ltr"]');

    expect(isolatedLTR).toContainText("Hello");
  });
});
```

## Environment Configuration

### .env.local

```env
# Analytics
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id

# API endpoints
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# Feature flags
NEXT_PUBLIC_ENABLE_EXPORT=true
NEXT_PUBLIC_ENABLE_SHARING=false
```

### next.config.ts

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Optimize images
  images: {
    unoptimized: true,
  },

  // Security headers
  headers: async () => {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
```

## Deployment Guide

### Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set production environment
vercel --prod
```

### Docker Deployment

```dockerfile
# Dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

```yaml
# docker-compose.yml
version: "3.8"
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      NODE_ENV: production
```

## Monitoring & Logging

```typescript
// utils/logger.ts
export const logger = {
  info: (message: string, data?: any) => {
    console.log(`[INFO] ${new Date().toISOString()}: ${message}`, data);
  },
  error: (message: string, error?: Error) => {
    console.error(`[ERROR] ${new Date().toISOString()}: ${message}`, error);
  },
  warn: (message: string, data?: any) => {
    console.warn(`[WARN] ${new Date().toISOString()}: ${message}`, data);
  },
};

// Track render performance
const trackRenderTime = (componentName: string, startTime: number) => {
  const duration = performance.now() - startTime;
  logger.info(`${componentName} rendered in ${duration.toFixed(2)}ms`);
};
```

## Common Issues & Solutions

### Issue: Text Direction Reset on Re-render

**Solution**: Use `useCallback` to prevent unnecessary re-renders

```typescript
const handleInputChange = useCallback((e: ChangeEvent<HTMLTextAreaElement>) => {
  setInputText(e.target.value);
}, []);
```

### Issue: Arabic Font Not Loading

**Solution**: Verify font import and fallback

```typescript
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  fallback: ["system-ui", "sans-serif"],
});
```

### Issue: Performance Degradation with Large Text

**Solution**: Implement text chunking

```typescript
const CHUNK_SIZE = 10000;

const processLargeText = (text: string) => {
  const chunks = [];
  for (let i = 0; i < text.length; i += CHUNK_SIZE) {
    chunks.push(text.slice(i, i + CHUNK_SIZE));
  }
  return chunks.map((chunk, idx) => (
    <div key={idx}>{chunk}</div>
  ));
};
```
