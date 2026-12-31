import React, {useContext} from "react";
import "./Achievement.scss";
import AchievementCard from "../../components/achievementCard/AchievementCard";
import {achievementSection} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";
export default function Achievement() {
  const {isDark} = useContext(StyleContext);
  if (!achievementSection.display) return null;
  const all = achievementSection.achievementsCards;
  const featured = [
    {...all[0], title: "AWS Solutions Architect Associate", subtitle: "Cloud architecture"},
    {title: "IBM Full Stack Developer Professional", subtitle: "Full-stack application development",
      image: require("../../assets/images/ibmLogo.png"), imageAlt: "IBM", footerLink: []},
    all.find(card => card.title === "Front-End Developer Expert")
  ].filter(Boolean);
  const others = all.filter(card => card !== all[0] && card.title !== "Front-End Developer Expert");
  return (
    <section className="main" id="achievements" aria-labelledby="credentials-title">
      <h2 className="experience-heading" id="credentials-title">Selected credentials</h2>
      <div className="achievement-cards-div">
        {featured.map(card => <AchievementCard key={card.title} isDark={isDark} cardInfo={{
          title: card.title, description: card.subtitle, image: card.image,
          imageAlt: card.imageAlt, footer: card.footerLink
        }} />)}
      </div>
      <details className="credential-archive">
        <summary>Additional courses and credentials</summary>
        <ul className="archive-list">
          {others.map(card => <li key={card.title}><h3>{card.title}</h3><p>{card.subtitle}</p>
            {(card.footerLink || []).filter(link => link.url).map(link =>
              <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                View credential<span className="sr-only"> — {card.title} (opens in a new tab)</span>
              </a>)}
          </li>)}
        </ul>
      </details>
    </section>
  );
}
