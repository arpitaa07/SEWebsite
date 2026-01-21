'use client';

import parse, { Element, HTMLReactParserOptions } from 'html-react-parser';
import Image from 'next/image';

type HtmlBlockProps = {
  html?: string;
  id?: string;
  priority?: boolean;
};

export default function HtmlBlock({ html, id, priority }: HtmlBlockProps) {
  if (!html) return null;

  const options: HTMLReactParserOptions = {
    replace: (domNode) => {
      if (domNode instanceof Element && domNode.name === 'img') {
        const { src, alt, width, height, class: className, style, ...attribs } = domNode.attribs;

        if (!src || src.startsWith('data:')) return; // Let default handling for SVGs or base64 if needed, or skip

        let imageSrc = src;
        if (!src.startsWith('http') && !src.startsWith('/')) {
          imageSrc = `/${src}`;
        }

        // Parse dimensions, fallback to something reasonable if missing to avoid build errors 
        // while fulfilling the "explicit width and height" requirement.
        const w = parseInt(width) || 800;
        const h = parseInt(height) || 600;

        // Simple style string to object conversion
        const styleObj: any = {};
        if (style) {
          style.split(';').forEach(s => {
            const parts = s.split(':');
            if (parts.length >= 2) {
              const k = parts[0].trim().replace(/-./g, x => x[1].toUpperCase());
              const v = parts.slice(1).join(':').trim();
              styleObj[k] = v;
            }
          });
        }

        const isPriority = priority ||
          attribs['fetchpriority'] === 'high' ||
          attribs['data-od-removed-fetchpriority'] === 'high';

        return (
          <Image
            src={imageSrc}
            alt={alt || 'Sharp Economy'}
            width={w}
            height={h}
            className={className}
            style={styleObj}
            priority={isPriority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        );
      }
    },
  };

  return (
    <div id={id} suppressHydrationWarning>
      {parse(html, options)}
    </div>
  );
}
