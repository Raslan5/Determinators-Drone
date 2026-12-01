import { brand, hero, ui } from "../content.js";
import { SplitWords } from "./Reveal.jsx";
import { inV2Folder } from "../lib/photos.js";

/* Cover photo goes in src/photos/home/home_cover/ (the first image is used). */
const coverPhoto = () => inV2Folder("home/home_cover").find((x) => x.type === "image");

/* Opening cover: full-screen photo with the headline on the left. */
export default function Intro() {
  const photo = coverPhoto();
  return (
    <section id="intro" className="intro surface-ink" data-surface="ink" aria-labelledby="intro-title">
      {photo ? (
        <img className="intro__bg" src={photo.url} alt={ui.intro.coverAlt} />
      ) : (
        <div className="intro__slot" role="img" aria-label={ui.intro.coverMissing}>
          <span>{ui.intro.coverMissing}</span>
        </div>
      )}
      <div className="wrap intro__layout">
        <div className="intro__inner">
          <SplitWords as="h1" id="intro-title" className="intro__title" text={hero.title} gate delay={250} />
        </div>
      </div>
      <a className="intro__next" href="#top" aria-label={brand.scroll}>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
          <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
