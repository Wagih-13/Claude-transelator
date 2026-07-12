"use client";

import { useState } from "react";
import BidiTextFormatter from "@/components/BidiTextFormatter";

export default function Home() {
  const [inputText, setInputText] = useState(
    'اختبر هذا النص المختلط. Here is some English text. و اضف اكثر من الكلمات العربية.\n\n## عنوان مهم\n\nهذا مثال على نص يحتوي على أكواد مثل `console.log("hello")` و روابط مثل https://example.com.',
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(inputText);
  };

  const handleClear = () => {
    setInputText("");
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInputText(text);
    } catch (err) {
      console.error("Failed to read clipboard:", err);
    }
  };

  return (
    <div className="flex flex-col h-auto min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-1">
            Claude Translator
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            منصة لتنسيق وإصلاح النصوص ثنائية الاتجاه (Bidi) من Claude AI
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden flex flex-col lg:flex-row gap-4 p-6 max-w-7xl mx-auto w-full">
        {/* Input Section */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
              Raw Text Input
            </label>
            <div className="flex gap-2">
              <button
                onClick={handlePaste}
                className="px-3 py-1 text-xs font-medium bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors"
              >
                Paste
              </button>
              <button
                onClick={handleCopy}
                className="px-3 py-1 text-xs font-medium bg-gray-500 hover:bg-gray-600 text-white rounded-md transition-colors"
              >
                Copy
              </button>
              <button
                onClick={handleClear}
                className="px-3 py-1 text-xs font-medium bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Paste your Claude AI-generated text here (with mixed Arabic and English)..."
            className="flex-1 p-4 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>

        {/* Output Section */}
        <div className="flex-1 flex flex-col">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Formatted Output
          </label>
          <div className="flex-1 overflow-hidden">
            <BidiTextFormatter text={inputText} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 px-6 py-4 text-center text-sm text-gray-600 dark:text-gray-400">
        <p>
          Claude Translator • Fixing bidirectional text rendering for mixed
          Arabic & English content
        </p>
      </footer>
    </div>
  );
}
