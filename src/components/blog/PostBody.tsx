import { Fragment, ReactNode } from "react";
import { Link } from "react-router-dom";

const inline = (text: string): ReactNode[] => {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      out.push(<strong key={k++} className="font-semibold text-foreground">{m[1]}</strong>);
    } else {
      const [label, href] = [m[2], m[3]];
      const cls = "text-primary font-medium underline underline-offset-4 decoration-primary/30 hover:decoration-primary transition-colors";
      if (href.startsWith("/") && !href.includes("#")) {
        out.push(<Link key={k++} to={href} className={cls}>{label}</Link>);
      } else if (href.startsWith("http")) {
        out.push(<a key={k++} href={href} className={cls} target="_blank" rel="noopener noreferrer">{label}</a>);
      } else {
        out.push(<a key={k++} href={href} className={cls}>{label}</a>);
      }
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
};

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const PostBody = ({ body }: { body: string }) => {
  const blocks = body.trim().split(/\n\s*\n/);
  return (
    <>
      {blocks.map((raw, i) => {
        const block = raw.trim();
        const lines = block.split("\n").map((l) => l.trim());
        if (block.startsWith("## ")) {
          const t = block.slice(3);
          return <h2 key={i} id={slugify(t)} className="text-2xl md:text-3xl font-bold text-foreground mt-12 mb-4 leading-tight scroll-mt-28">{t}</h2>;
        }
        if (block.startsWith("### ")) {
          return <h3 key={i} className="text-lg md:text-xl font-bold text-foreground mt-8 mb-3">{block.slice(4)}</h3>;
        }
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={i} className="my-5 space-y-2.5">
              {lines.map((l, j) => (
                <li key={j} className="relative pl-6 text-muted-foreground leading-relaxed before:content-[''] before:absolute before:left-1 before:top-[0.6em] before:w-2 before:h-2 before:rounded-full before:bg-primary/70">
                  {inline(l.slice(2))}
                </li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return (
            <ol key={i} className="my-5 space-y-2.5">
              {lines.map((l, j) => (
                <li key={j} className="flex gap-3 text-muted-foreground leading-relaxed">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center mt-0.5">{j + 1}</span>
                  <span>{inline(l.replace(/^\d+\.\s/, ""))}</span>
                </li>
              ))}
            </ol>
          );
        }
        return (
          <p key={i} className="my-5 text-muted-foreground leading-relaxed">
            {lines.map((l, j) => (
              <Fragment key={j}>{j > 0 && " "}{inline(l)}</Fragment>
            ))}
          </p>
        );
      })}
    </>
  );
};

export default PostBody;
