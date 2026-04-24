import React from "react";
import "./ExperienceCard.scss";

export default function ExperienceCard({cardInfo, isDark, isLast}) {
  return (
    <div className="exp-item">
      <div className="exp-timeline">
        <div className={isDark ? "exp-dot dark" : "exp-dot"} />
        {!isLast && <div className={isDark ? "exp-line dark" : "exp-line"} />}
      </div>
      <div className={isDark ? "exp-body dark" : "exp-body"}>
        <div className="exp-header">
          <h3 className={isDark ? "exp-company dark" : "exp-company"}>
            {cardInfo.company}
          </h3>
          <span className={isDark ? "exp-date dark" : "exp-date"}>
            {cardInfo.date}
          </span>
        </div>
        <p className={isDark ? "exp-role dark" : "exp-role"}>{cardInfo.role}</p>
        <p className={isDark ? "exp-desc dark" : "exp-desc"}>{cardInfo.desc}</p>
        {cardInfo.descBullets && (
          <ul className={isDark ? "exp-bullets dark" : "exp-bullets"}>
            {cardInfo.descBullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
