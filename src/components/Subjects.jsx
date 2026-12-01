import { ui } from "../content.js";

export default function Subjects() {
  return (
    <section id="subjects" data-wave className="section subjects surface-paper" data-surface="paper" aria-labelledby="subjects-title">
      <div className="wrap">
        <h1 id="subjects-title" className="h2">
          {ui.subjects.title}
        </h1>
        <p className="subjects__text">{ui.subjects.text}</p>
      </div>
    </section>
  );
}
