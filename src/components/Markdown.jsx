// Markdown.jsx
import ReactMarkdown from "react-markdown";

const Markdown = ({ content }) => {
  return (
    <div className="w-full border border-[#393532] rounded-md p-4 min-h-[180px] max-h-[300px] overflow-y-auto prose prose-invert prose-sm max-w-none">
      {content ? (
        <ReactMarkdown>{content}</ReactMarkdown>
      ) : (
        <p className="text-[#393532] italic">Preview will appear here...</p>
      )}
    </div>
  );
};

export default Markdown;