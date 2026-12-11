interface InlineCodeTextProps {
  text: string;
}

export function InlineCodeText({ text }: InlineCodeTextProps) {
  const parts = text.split(/(`[^`]+`)/g);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return (
            <code
              key={index}
              className="rounded-md bg-slate-800 px-1.5 py-0.5 font-mono text-[0.9em] text-indigo-300"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}
