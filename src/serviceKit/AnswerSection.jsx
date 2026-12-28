import { Link, useLocation } from "react-router-dom";
import { Check, ArrowUpRight } from "lucide-react";
import { SkSection, SkHead } from "./ServiceKit";
import { answersByPath } from "../seo/answers";
import "./AnswerSection.css";

/*
 * "Quick answers" block on service pages: question headings, a direct first-sentence
 * answer, and comparison tables / lists. Content lives in src/seo/answers.js (also used
 * for the FAQPage schema and llms.txt).
 */
export default function AnswerSection({ heading }) {
  const { pathname } = useLocation();
  const items = answersByPath[pathname.replace(/\/+$/, "") || "/"];
  if (!items?.length) return null;
  return (
    <SkSection className="sk-answers" label="Quick answers">
      <SkHead eyebrow="Quick answers" index={`${String(items.length).padStart(2, "0")} questions`} title="Straight answers to" accent="the questions we hear most." {...heading} />
      <div className="sk-answers__list">
        {items.map((item) => (
          <article key={item.q} className="sk-answer" data-nx-reveal>
            <h3>{item.q}</h3>
            <p className="sk-answer__lead">{item.answer}</p>
            {item.points && (
              <ul className="sk-answer__points">
                {item.points.map((p) => <li key={p}><Check size={16} aria-hidden="true" /> {p}</li>)}
              </ul>
            )}
            {item.table && (
              <div className="sk-answer__table" role="region" aria-label={item.q} tabIndex={0}>
                <table>
                  <thead>
                    <tr>{item.table.columns.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr>
                  </thead>
                  <tbody>
                    {item.table.rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) => (i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {item.links && (
              <p className="sk-answer__links">
                {item.links.map(([label, to]) => <Link key={to} to={to}>{label} <ArrowUpRight size={14} aria-hidden="true" /></Link>)}
              </p>
            )}
          </article>
        ))}
      </div>
    </SkSection>
  );
}
