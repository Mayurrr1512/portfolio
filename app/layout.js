import { Inter, Anton } from 'next/font/google';
import './globals.css';
import { site } from '@/data/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--font-anton' });

export const metadata = {
  title: `${site.name} | ${site.role}`,
  description: site.intro,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${anton.variable}`}>
      <head>
        {/* hide animated elements before first paint, only when motion is allowed */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-motion')",
          }}
        />
      </head>
      <body className="font-sans text-[17px] leading-relaxed">{children}</body>
    </html>
  );
}
