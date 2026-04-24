import React, {useContext} from "react";
import {Fade} from "react-reveal";
import "./Testimonials.scss";
import StyleContext from "../../contexts/StyleContext";

const TESTIMONIALS = [
  {
    name: "Nuno",
    initials: "N",
    role: "Engineering Manager",
    source: "Slack",
    text: "Tran was one of the best developers I worked with, not just within Proxify, but in general. Showed vast technical knowledge, great skill at problem solving and excellent ability to investigate problems, understand system flows and business processes. Tran gave fundamental contributions to the success of our project, including several architecture and design proposals that improved the performance of the applications we're working on. Tran takes care to document well and test his code. He's also very easy to work with, listening and taking into account the views of his colleagues, finding compromises when working in a team, aiming always to achieve the best outcome for the project he's working on.",
    screenshot: "/testimonials/testimonial-1.png"
  },
  {
    name: "Andrew",
    initials: "A",
    role: "Director of Engineering",
    source: "Slack",
    text: "Tran is an experienced engineer and we were happy to have him work as part of our team. He is technically very strong and introduced new ideas and technical improvements as well as implementing product features in a timely manner. I am happy to recommend him to future employers.",
    screenshot: "/testimonials/testimonial-2.png"
  },
  {
    name: "André",
    initials: "A",
    role: "Product Owner · Friss",
    source: "LinkedIn",
    text: "Tran is an exceptional Developer whose dedication and work ethic brought significant successes to the many projects he worked on. Having had the joy of collaborating with him closely on numerous occasions I can vouch for his exceptional skills and professionalism. His technical proficiency and strive to learn more while demonstrating deep understanding of complex software development concepts next to a remarkable ability to solve intricate performance problems efficiently. Tran approaches challenges with a positive attitude and with determination. Being a true team player, he was always ready to offer support and guidance. His kindness made him a joy to work with. Anyone with him onboard is lucky.",
    screenshot: "/testimonials/testimonial-3.png"
  },
  {
    name: "Caleb",
    initials: "C",
    role: "Senior Software Engineer · Friss",
    source: "LinkedIn",
    text: "I had the opportunity to work with Tran at Friss. I alongside the rest of the team highly valued his exemplary skills, his innovation and his dedication to delivering well written and manageable components. He helped the team get rid of a lot of technical debt and both introduced and improved upon a multitude of services that have had a direct positive impact on the company's bottom line. With extensive experience in all the main Python frameworks, SQL, Elasticsearch, Azure services and a deep understanding of Kubernetes, Tran has made major contributions to the Friss eco-system. Aside from being very knowledgeable, Tran is also always willing to lend a helping hand and give advice. This will be sorely missed at Friss.",
    screenshot: "/testimonials/testimonial-4.png"
  }
];

export default function Testimonials() {
  const {isDark} = useContext(StyleContext);

  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="testimonials-section">
        <h1
          className={
            isDark ? "dark-mode testimonials-heading" : "testimonials-heading"
          }
        >
          Testimonials
        </h1>
        <p
          className={
            isDark
              ? "dark-mode subTitle testimonials-sub"
              : "subTitle testimonials-sub"
          }
        >
          What colleagues and clients say
        </p>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className={isDark ? "t-card dark" : "t-card"}>
              <span className="t-quote">{"\u201C"}</span>
              <p className={isDark ? "t-text dark" : "t-text"}>{t.text}</p>
              <div className="t-footer">
                <div className="t-avatar">{t.initials}</div>
                <div className="t-meta">
                  <span className={isDark ? "t-name dark" : "t-name"}>
                    {t.name}
                  </span>
                  {t.role && (
                    <span className={isDark ? "t-role dark" : "t-role"}>
                      {t.role}
                    </span>
                  )}
                </div>
                <a
                  href={t.screenshot}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={isDark ? "t-source dark" : "t-source"}
                  title={`View original ${t.source} message`}
                >
                  {t.source} ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Fade>
  );
}
