import React from "react";

export default function RelatedArticles() {
  const articles = [
    { title: "How To Protect Threats From Hackers", image: "/protectingthread.jpg" },
    { title: "How To Protect Threats From Hackers", image: "/lockthread.jpg" },
    { title: "How To Protect Threats From Hackers", image: "/savethread.jpg" },
    { title: "How To Protect Threats From Hackers", image: "/Protection.jpg" },
  ];

  return (
    <section className="related-articles-section">
      <div className="container">
        <h2>Related Articles</h2>
        <div className="article-grid">
          {articles.map((article, i) => (
            <div key={i} className="article-card">
              <div className="article-img-wrapper">
                {/* Placeholder image. Replace with your actual image path. */}
                <img src={article.image} alt={article.title} />
              </div>
              <div className="article-content">
                <h4>{article.title}</h4>
                <p className="article-excerpt">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
                <button className="btn-secondary">Read More</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}