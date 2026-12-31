import React from "react";
import "./AchievementCard.scss";
export default function AchievementCard({cardInfo, isDark}) {
  const links = (cardInfo.footer || []).filter(link => link.url);
  return (
    <article className={isDark ? "dark-mode certificate-card" : "certificate-card"}>
      <div className="certificate-image-div">
        <img src={cardInfo.image} alt={cardInfo.imageAlt || ""} className="card-image" loading="lazy" />
      </div>
      <div className="certificate-detail-div">
        <h3 className={isDark ? "dark-mode card-title" : "card-title"}>{cardInfo.title}</h3>
        <p className={isDark ? "dark-mode card-subtitle" : "card-subtitle"}>{cardInfo.description}</p>
      </div>
      {links.length > 0 && <div className="certificate-card-footer">
        {links.map(link => <a key={link.url} className="certificate-tag" href={link.url} target="_blank" rel="noopener noreferrer">
          {link.name}<span className="sr-only"> — {cardInfo.title} (opens in a new tab)</span>
        </a>)}
      </div>}
    </article>
  );
}
