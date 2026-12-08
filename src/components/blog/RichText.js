import Link from "next/link";

/** Renders [text](href) links and **bold** inside a string. Internal links use next/link. */
export default function RichText({ text }) {
  const parts = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let match;
  let key = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[1]) {
      const href = match[2];
      parts.push(
        href.startsWith("/") ? (
          <Link key={key++} href={href} className="font-semibold text-gold underline decoration-gold/30 underline-offset-4 hover:decoration-gold">
            {match[1]}
          </Link>
        ) : (
          <a key={key++} href={href} target="_blank" rel="noreferrer" className="text-gold underline decoration-gold/30 underline-offset-4">
            {match[1]}
          </a>
        ),
      );
    } else {
      parts.push(<strong key={key++} className="font-semibold text-cream">{match[3]}</strong>);
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
