import React, { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

const KEYWORDS = new Set([
  "def",
  "return",
  "if",
  "elif",
  "else",
  "for",
  "while",
  "in",
  "and",
  "or",
  "not",
  "True",
  "False",
  "None",
]);

const BUILTINS = new Set(["print", "range", "len"]);

function highlightLine(line) {
  const commentIdx = line.indexOf("#");
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : "";

  const tokens = codePart.split(/("[^"]*"|'[^']*'|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b)/g);

  return (
    <>
      {tokens.map((token, idx) => {
        if (!token) return null;
        if (
          (token.startsWith('"') && token.endsWith('"')) ||
          (token.startsWith("'") && token.endsWith("'"))
        ) {
          return (
            <span key={idx} className="text-[#FFC857]">
              {token}
            </span>
          );
        }
        if (KEYWORDS.has(token)) {
          return (
            <span key={idx} className="text-[#4ADE80] font-semibold">
              {token}
            </span>
          );
        }
        if (BUILTINS.has(token)) {
          return (
            <span key={idx} className="text-[#60A5FA] font-medium">
              {token}
            </span>
          );
        }
        if (/^\d+(?:\.\d+)?$/.test(token)) {
          return (
            <span key={idx} className="text-[#F472B6]">
              {token}
            </span>
          );
        }
        return (
          <span key={idx} className="text-[#F8FAFC]">
            {token}
          </span>
        );
      })}
      {commentPart && <span className="text-slate-400 italic">{commentPart}</span>}
    </>
  );
}

export default function CodeBlock({ code, title = "Python" }) {
  const [copied, setCopied] = useState(false);

  if (!code) return null;

  const lines = code.split("\n");

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="rounded-2xl overflow-hidden bg-[#172B4D] shadow-soft border border-[#233D6B]">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#11203A] border-b border-[#233D6B]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFC857]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#16A36A]" />
          </div>
          <span className="ml-2 text-xs font-medium text-slate-300 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-[#16A36A]" />
            {title}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="text-xs text-slate-300 hover:text-white flex items-center gap-1 px-2 py-1 rounded-md hover:bg-white/10 transition"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#16A36A]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm font-mono leading-relaxed">
        {lines.map((line, i) => (
          <div key={i} className="flex">
            <span className="select-none text-slate-500 w-6 shrink-0 text-right mr-4 text-xs leading-6">
              {i + 1}
            </span>
            <code className="leading-6 whitespace-pre">{highlightLine(line)}</code>
          </div>
        ))}
      </pre>
    </div>
  );
}
