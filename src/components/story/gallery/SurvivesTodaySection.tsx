import { TheaterGallery } from "./TheaterGallery";
import { SURVIVING_THEATERS_GALLERY } from "./curatedGalleries";
import section from "@/components/story/section.module.css";

export function SurvivesTodaySection() {
  return (
    <section className={section.section} id="survives-today" style={{ paddingTop: 16, paddingBottom: 24 }}>
      <div className={section.inner}>
        <p className={section.lede}>
          Out of the theaters that continue to exist today, 39 of them don&rsquo;t actively show films anymore, with
          81 of them actively showing movies.<sup>1</sup>
        </p>
        <ol className={section.footnotes}>
          <li>
            Counts come from Cinema Treasures&rsquo; full export. The map plots the 74 and 38 of these that have a
            usable opening year and location.
          </li>
        </ol>
      </div>
      <div className={section.wide}>
        <TheaterGallery items={SURVIVING_THEATERS_GALLERY} />
      </div>
    </section>
  );
}
