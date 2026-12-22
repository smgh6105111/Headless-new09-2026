"use client";

import parse, { domToReact, Element } from "html-react-parser";
import CodeBlock from "./CodeBlock";

export default function PostContent({ content }) {
  const options = {
    replace: (domNode) => {
      // If the parser finds a <pre> tag, replace it with our custom component
      if (domNode instanceof Element && domNode.name === "pre") {
        const rawCode = domNode.textContent || "";
        return (
          <CodeBlock
            code={rawCode}
            language="javascript"
            filename="snippet.js"
          />
        );
      }
    },
  };

  return (
    <div className="prose dark:prose-invert max-w-none">
      {parse(content, options)}
    </div>
  );
}
