/*
 * The site footer: the copyright line, one line on who Ali is, then "ali.dev" set huge as an outline
 * whose fill fades into the page, its last part cut off by the page edge. The dot is the accent.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 overflow-hidden">
      <style>{WORDMARK_CSS}</style>
      <div className="max-w-6xl mx-auto px-6">
        <div className="border-t border-gray-200 dark:border-gray-800 py-6 text-sm text-gray-500 dark:text-gray-400">
          &copy; {year} Ali Khaled. All rights reserved.
        </div>
        <p className="border-t border-gray-200 dark:border-gray-800 pt-6 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
          Ali Khaled is a full-stack software engineer in Cairo building web applications end to end, from the
          interface people use to the server it runs on. Open to full-time remote roles.
        </p>
      </div>

      {/* the wordmark: decorative, the name is already in the line above */}
      <div aria-hidden="true" className="select-none flex justify-center pt-10 -mb-[0.1em] text-[clamp(4.5rem,19vw,17rem)] leading-[0.8]">
        <span className="footer-wordmark font-medium tracking-[-0.03em]">ali</span>
        <span className="self-end mb-[0.12em] mx-[0.03em] inline-block size-[0.13em] shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500" />
        <span className="footer-wordmark font-medium tracking-[-0.03em]">dev</span>
      </div>
    </footer>
  );
}

// a thin outline over a fill that fades down into the page (kept here, not in globals.css)
const WORDMARK_CSS = `
.footer-wordmark {
  color: transparent;
  -webkit-text-stroke: 1px rgb(148 163 184 / 0.55);
  background-image: linear-gradient(180deg, rgb(147 170 240 / 0.75) 0%, rgb(199 210 254 / 0.35) 55%, transparent 92%);
  -webkit-background-clip: text;
  background-clip: text;
}
.dark .footer-wordmark {
  -webkit-text-stroke-color: rgb(100 116 139 / 0.5);
  background-image: linear-gradient(180deg, rgb(59 92 246 / 0.42) 0%, rgb(79 70 229 / 0.16) 55%, transparent 92%);
}
`;
