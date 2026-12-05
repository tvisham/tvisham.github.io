import type { RichText as RichTextContent } from "../data/profile";

export function RichText({ content }: { content: RichTextContent }) {
  return (
    <>
      {content.map((segment, index) =>
        typeof segment === "string" ? segment : <mark key={index}>{segment.mark}</mark>,
      )}
    </>
  );
}
