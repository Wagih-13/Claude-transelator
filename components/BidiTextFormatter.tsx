"use client";

import React, { useState, useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface BidiFormatterProps {
  text: string;
}

// Regex to detect LTR content (English, numbers, code, URLs)
const LTR_PATTERN =
  /[a-zA-Z0-9][a-zA-Z0-9`\-_./:()[\]{}@#$%&*+=<>!?'"~,;.|\\  ]*[a-zA-Z0-9]/g;
// Component to wrap LTR content with proper bidi isolation
const BidiIsolatedSpan: React.FC<{ children: string }> = ({ children }) => {
  if (!children) return null;

  return (
    <span
      dir="ltr"
      style={{
        unicodeBidi: "isolate",
        display: "inline-block",
      }}
      className="font-mono px-1 rounded text-blue-700 dark:text-blue-300"
    >
      {children}
    </span>
  );
};

// Process text to isolate LTR content
const processBidiText = (text: string): (string | React.ReactElement)[] => {
  const parts: (string | React.ReactElement)[] = [];
  let lastIndex = 0;
  let keyCounter = 0;

  const matches = Array.from(text.matchAll(LTR_PATTERN));

  matches.forEach((match) => {
    const matchStart = match.index!;
    const matchEnd = matchStart + match[0].length;

    // Add Arabic text before this LTR match
    if (matchStart > lastIndex) {
      parts.push(text.substring(lastIndex, matchStart));
    }

    // Add isolated LTR content
    if (match[0].trim()) {
      parts.push(
        <BidiIsolatedSpan key={`ltr-${keyCounter++}`}>
          {match[0]}
        </BidiIsolatedSpan>,
      );
    }

    lastIndex = matchEnd;
  });

  // Add remaining text
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts.length === 0 ? [text] : parts;
};

// Custom component renderer for markdown
const createBidiMarkdownComponents = () => {
  return {
    p: ({ children }: any) => (
      <p className="text-right mb-4 leading-7 text-gray-700 dark:text-gray-300">
        {Array.isArray(children)
          ? children.map((child, idx) => {
              if (typeof child === "string") {
                return (
                  <React.Fragment key={idx}>
                    {processBidiText(child)}
                  </React.Fragment>
                );
              }
              return child;
            })
          : typeof children === "string"
            ? processBidiText(children)
            : children}
      </p>
    ),
    h1: ({ children }: any) => (
      <h1 className="text-right text-4xl font-bold mb-6 mt-8 text-gray-900 dark:text-gray-50">
        {children}
      </h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="text-right text-3xl font-bold mb-5 mt-7 text-gray-800 dark:text-gray-100">
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-right text-2xl font-bold mb-4 mt-6 text-gray-800 dark:text-gray-100">
        {children}
      </h3>
    ),
    ul: ({ children }: any) => (
      <ul className="text-right mb-4 ml-6 list-disc list-inside text-gray-700 dark:text-gray-300">
        {children}
      </ul>
    ),
    ol: ({ children }: any) => (
      <ol className="text-right mb-4 ml-6 list-decimal list-inside text-gray-700 dark:text-gray-300">
        {children}
      </ol>
    ),
    li: ({ children }: any) => (
      <li className="mb-2">
        {Array.isArray(children)
          ? children.map((child, idx) => {
              if (typeof child === "string") {
                return (
                  <React.Fragment key={idx}>
                    {processBidiText(child)}
                  </React.Fragment>
                );
              }
              return child;
            })
          : typeof children === "string"
            ? processBidiText(children)
            : children}
      </li>
    ),
    code: ({ inline, children }: any) => {
      if (inline) {
        return (
          <code
            dir="ltr"
            style={{ unicodeBidi: "isolate", display: "inline-block" }}
            className="font-mono bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded text-gray-900 dark:text-gray-100 text-sm"
          >
            {children}
          </code>
        );
      }
      return (
        <code
          dir="ltr"
          style={{ unicodeBidi: "isolate" }}
          className="font-mono text-gray-100 dark:text-gray-200"
        >
          {children}
        </code>
      );
    },
    pre: ({ children }: any) => (
      <pre
        dir="ltr"
        style={{ unicodeBidi: "isolate" }}
        className="text-right mb-4 p-4 bg-gray-900 dark:bg-gray-950 rounded-lg overflow-x-auto text-sm text-gray-100"
      >
        {children}
      </pre>
    ),
    blockquote: ({ children }: any) => (
      <blockquote
        dir="rtl"
        className="text-right mb-4 pr-4 border-r-4 border-gray-400 dark:border-gray-600 text-gray-600 dark:text-gray-400 italic"
      >
        {children}
      </blockquote>
    ),
    a: ({ href, children }: any) => (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 dark:text-blue-400 hover:underline"
        style={{ unicodeBidi: "bidi-override" }}
      >
        {children}
      </a>
    ),
    strong: ({ children }: any) => (
      <strong className="font-bold text-gray-900 dark:text-gray-50">
        {children}
      </strong>
    ),
    em: ({ children }: any) => (
      <em className="italic text-gray-800 dark:text-gray-200">{children}</em>
    ),
    table: ({ children }: any) => (
      <table className="text-right mb-4 w-full border-collapse">
        {children}
      </table>
    ),
    thead: ({ children }: any) => (
      <thead className="bg-gray-200 dark:bg-gray-800">{children}</thead>
    ),
    tbody: ({ children }: any) => <tbody>{children}</tbody>,
    tr: ({ children }: any) => (
      <tr className="border-b border-gray-300 dark:border-gray-700">
        {children}
      </tr>
    ),
    th: ({ children }: any) => (
      <th className="p-2 text-right font-bold text-gray-900 dark:text-gray-50">
        {children}
      </th>
    ),
    td: ({ children }: any) => (
      <td className="p-2 text-right text-gray-700 dark:text-gray-300">
        {children}
      </td>
    ),
  };
};

export const BidiTextFormatter: React.FC<BidiFormatterProps> = ({ text }) => {
  const components = useMemo(() => createBidiMarkdownComponents(), []);

  return (
    <div
      dir="rtl"
      className="h-full overflow-auto p-6 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-50"
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {text}
      </ReactMarkdown>
    </div>
  );
};

export default BidiTextFormatter;
