import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export function MarkdownRenderer({ content, className }: MarkdownRendererProps) {
  return (
    <div className={cn("prose prose-sm md:prose-base prose-slate max-w-none dark:prose-invert", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ node, ...props }) => <h1 className="text-xl font-bold mt-6 mb-4" {...props} />,
          h2: ({ node, ...props }) => <h2 className="text-lg font-bold mt-5 mb-3 text-foreground" {...props} />,
          h3: ({ node, ...props }) => <h3 className="text-base font-semibold mt-4 mb-2 text-foreground" {...props} />,
          p: ({ node, ...props }) => <p className="mb-4 leading-relaxed text-muted-foreground" {...props} />,
          ul: ({ node, ...props }) => <ul className="list-disc pl-6 mb-4 text-muted-foreground" {...props} />,
          ol: ({ node, ...props }) => <ol className="list-decimal pl-6 mb-4 text-muted-foreground" {...props} />,
          li: ({ node, ...props }) => <li className="mb-1" {...props} />,
          a: ({ node, ...props }) => <a className="text-primary hover:underline font-medium" {...props} />,
          blockquote: ({ node, ...props }) => (
            <blockquote className="border-l-4 border-primary/30 pl-4 italic my-4 text-muted-foreground" {...props} />
          ),
          code: ({ node, className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || "");
            const isInline = !match && !String(children).includes("\\n");
            return isInline ? (
              <code className="bg-muted px-1.5 py-0.5 rounded-md text-sm font-mono text-foreground" {...props}>
                {children}
              </code>
            ) : (
              <div className="rounded-md bg-muted overflow-hidden my-4 border border-border">
                <div className="bg-muted-foreground/10 px-4 py-2 text-xs font-mono text-muted-foreground border-b border-border">
                  {match ? match[1] : "code"}
                </div>
                <pre className="p-4 overflow-x-auto">
                  <code className="text-sm font-mono text-foreground" {...props}>
                    {children}
                  </code>
                </pre>
              </div>
            );
          },
          table: ({ node, ...props }) => (
            <div className="overflow-x-auto my-6">
              <table className="w-full text-sm text-left border-collapse" {...props} />
            </div>
          ),
          th: ({ node, ...props }) => (
            <th className="bg-muted px-4 py-2 font-semibold text-foreground border border-border" {...props} />
          ),
          td: ({ node, ...props }) => (
            <td className="px-4 py-2 border border-border text-muted-foreground" {...props} />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
