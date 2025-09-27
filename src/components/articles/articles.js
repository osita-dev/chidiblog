import React, { useEffect, useState } from "react";
import ArticleCard from "./articleCard";

export default function Articles() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch("/articles.json") // mock file in public
      .then((res) => res.json())
      .then((data) => setArticles(data))
      .catch((err) => console.error("Error loading articles:", err));
  }, []);

  return (
    <section className="articles">
      {articles.map((a) => (
        <ArticleCard key={a.id} article={a} />
      ))}
    </section>
  );
}
