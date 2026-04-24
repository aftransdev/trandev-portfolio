import React, {useContext} from "react";
import "./EducationCard.scss";
import StyleContext from "../../contexts/StyleContext";

export default function EducationCard({school, isLast}) {
  const {isDark} = useContext(StyleContext);

  return (
    <div className="edu-item">
      <div className="edu-timeline">
        <div className={isDark ? "edu-dot dark" : "edu-dot"} />
        {!isLast && <div className={isDark ? "edu-line dark" : "edu-line"} />}
      </div>
      <div className={isDark ? "edu-body dark" : "edu-body"}>
        <div className="edu-header">
          <div className="edu-school-row">
            {school.logo && (
              <img
                className="edu-logo"
                src={school.logo}
                alt={school.schoolName}
                crossOrigin="anonymous"
              />
            )}
            <div>
              <h3 className={isDark ? "edu-school dark" : "edu-school"}>
                {school.schoolName}
              </h3>
              <p className={isDark ? "edu-degree dark" : "edu-degree"}>
                {school.subHeader}
              </p>
            </div>
          </div>
          <span className={isDark ? "edu-date dark" : "edu-date"}>
            {school.duration}
          </span>
        </div>
        {school.desc && (
          <p className={isDark ? "edu-desc dark" : "edu-desc"}>{school.desc}</p>
        )}
        {school.descBullets && school.descBullets.length > 0 && (
          <ul className={isDark ? "edu-bullets dark" : "edu-bullets"}>
            {school.descBullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
