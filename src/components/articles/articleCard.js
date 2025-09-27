import { Link } from "react-router-dom";

export default function ArticleCard({ article }) {
  return (
    <div className="article-card">
      <Link to="/article/1" className="Link">
        <div className="article-text">
          <small className="article-category">{article.category}</small>
          <h2 className="article-title">{article.title}</h2>
          <p className="article-excerpt">{article.excerpt}</p>
        </div>
      </Link>
      <img src={article.image} alt={article.title} className="article-image" />
    </div>
  );
}
