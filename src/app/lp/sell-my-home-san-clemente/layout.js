import { serif, sans } from '../../fonts/lpFonts';

// Landing page type: Newsreader (headings) + Figtree (text).

export default function Layout({ children }) {
  return <div className={`${serif.variable} ${sans.variable} lp-sans`}>{children}</div>;
}
