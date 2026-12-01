import { Rich } from "../lib/text.jsx";
import { site, team, ui } from "../content.js";
import { BrandMark } from "./Nav.jsx";
import { safeHref } from "../lib/url.js";

const safeUrl = (u) => {
  const r = safeHref(u);
  return r?.external ? r.href : null;
};

export default function Footer() {
  const c = site.course;
  const courseUrl = safeUrl(c.url);
  const t = ui.footer;
  const tt = ui.team;
  const linkedins = team.members
    .map((m) => ({ name: m.name, url: safeUrl(m.links?.linkedin) }))
    .filter((m) => m.url);
  return (
    <footer className="footer surface-ink" data-surface="ink" data-wave>
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <h2 className="footer__head">{t.course}</h2>
            <p>
              {courseUrl ? (
                <a href={courseUrl} target="_blank" rel="noopener noreferrer">
                  {c.name}
                </a>
              ) : (
                c.name
              )}
            </p>
            <p className="footer__muted">
              {c.school}, {c.university}
            </p>
          </div>
          <div>
            <h2 className="footer__head">{t.where}</h2>
            <p className="footer__muted">
              {c.address.map((line) => (
                <span key={line} className="footer__line">
                  {line}
                </span>
              ))}
            </p>
          </div>
          <div>
            <h2 className="footer__head">{t.contact}</h2>
            {linkedins.length > 0 && (
              <ul className="footer__links">
                {linkedins.map((m) => (
                  <li key={m.url} className="footer__link-item">
                    {m.name}{t.nameSep}
                    <a href={m.url} target="_blank" rel="noopener noreferrer">
                      <span className="sr-only">{m.name}{t.possessive}</span>
                      {t.linkedin}
                      <span className="sr-only">{tt.newTab}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="footer__base">
          <span className="footer__brand">
            <BrandMark size={18} />
            <span>
              © {site.year} <Rich text={site.teamName} />. {t.credit}
            </span>
          </span>
          <a href="#top" className="footer__top">
            {t.top}
          </a>
        </div>
      </div>
    </footer>
  );
}
