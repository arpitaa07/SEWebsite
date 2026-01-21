import { notFound } from 'next/navigation';
import BodyAttributes from './components/BodyAttributes';
import HtmlBlock from './components/HtmlBlock';
import DynamicEvents from './components/Dynamic/DynamicEvents';
import DynamicPartners from './components/Dynamic/DynamicPartners';
import { loadHomeSlices } from './lib/home';

export default async function HomePage() {
  const slices = await loadHomeSlices();
  if (!slices) return notFound();

  const { header, footer, sections, bodyAttributes } = slices;

  return (
    <>
      <BodyAttributes attributes={bodyAttributes} />
      <HtmlBlock id="legacy-header" html={header} />
      <main id="home-content">
        <HtmlBlock id="hero" html={sections.hero} priority={true} />
        <HtmlBlock id="highlight-grid" html={sections.highlightGrid} />
        <DynamicEvents initialHtml={sections.infoGrid} />
        <DynamicPartners initialHtml={sections.iconGrid} />
        <HtmlBlock id="media-strip" html={sections.mediaStrip} />
        <HtmlBlock id="featured-on" html={sections.featuredOn} />
      </main>
      <HtmlBlock id="legacy-footer" html={footer} />
    </>
  );
}
