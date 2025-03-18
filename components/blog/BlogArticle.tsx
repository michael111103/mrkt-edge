import Link from "next/link";
import { motion } from "framer-motion";

interface BlogArticleProps {
  title: string;
  content: string[];
  slug: string;
  isPreview?: boolean;
}

export function BlogArticle({
  title,
  content,
  slug,
  isPreview = false,
}: BlogArticleProps) {
  const ContentWrapper = isPreview ? Link : "div";
  const previewContent = content[0].substring(0, 300) + "...";

  // Function to process text and wrap bold sections in spans
  const processBoldText = (text: string) => {
    return text.split("**").map((part, index) => {
      return index % 2 === 1 ? (
        <span key={index} className="font-semibold text-white">
          {part}
        </span>
      ) : (
        part
      );
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ContentWrapper
        href={isPreview ? `/blog/${slug}` : "#"}
        className={`block ${
          isPreview
            ? "group border-b border-zinc-800 py-12 transition-colors hover:bg-zinc-900"
            : "mt-8"
        }`}
      >
        <article className="prose prose-invert max-w-none">
          <h1
            className={`text-4xl md:text-5xl font-bold tracking-tight text-white mb-8 ${
              isPreview ? "hover:text-zinc-200 transition-colors" : ""
            }`}
          >
            {title}
          </h1>
          <div className="space-y-6">
            {isPreview ? (
              <p className="text-zinc-400 leading-7 text-lg">
                {previewContent}
              </p>
            ) : (
              content.map((paragraph, index) => {
                // Check for different heading levels and special sections
                if (paragraph.startsWith("## ")) {
                  // Main section heading (##)
                  return (
                    <h2
                      key={index}
                      className="text-2xl font-bold text-white mt-16 mb-6"
                    >
                      {processBoldText(paragraph.replace("## ", ""))}
                    </h2>
                  );
                } else if (paragraph.startsWith("### ")) {
                  // Subsection heading (###)
                  return (
                    <h3
                      key={index}
                      className="text-xl font-semibold text-white mt-8 mb-4"
                    >
                      {processBoldText(paragraph.replace("### ", ""))}
                    </h3>
                  );
                } else if (paragraph === "---") {
                  // Horizontal rule
                  return <hr key={index} className="my-12 border-zinc-800" />;
                } else if (paragraph.startsWith("- ")) {
                  // List items
                  return (
                    <p
                      key={index}
                      className="text-zinc-300 leading-7 text-lg pl-4"
                    >
                      • {processBoldText(paragraph.replace("- ", ""))}
                    </p>
                  );
                } else {
                  // Regular paragraphs
                  return (
                    <p key={index} className="text-zinc-300 leading-7 text-lg">
                      {processBoldText(paragraph)}
                    </p>
                  );
                }
              })
            )}
          </div>
        </article>
      </ContentWrapper>
    </motion.div>
  );
}
