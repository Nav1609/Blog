import React from "react";
import "./Blog.css";

const posts = [
  {
    id: 1,
    title: "Tile One",
    description: "This is a short description for blog post one.",
  },
  {
    id: 2,
    title: "Tile Two",
    description: "This is a short description for blog post two.",
  },
  {
    id: 3,
    title: "Tile Three",
    description: "This is a short description for blog post three.",
  },
];

const Blog = () => {
  return (
    <section className="blog">
      {posts.map(({ id, title, description }) => (
        <article key={id} className="blog-tile">
          <div className="blog-header">
            <strong>{title}</strong>
            <a href="https://www.google.com/search?q=blogger+app&rlz=1C1ONGR_enIN1121IN1121&oq=blogger+app&gs_lcrp=EgZjaHJvbWUqDggAEEUYJxg7GIAEGIoFMg4IABBFGCcYOxiABBiKBTIHCAEQABiABDIMCAIQABgUGIcCGIAEMgcIAxAAGIAEMgcIBBAAGIAEMgwIBRAAGEMYgAQYigUyBwgGEAAYgAQyBwgHEAAYgAQyBwgIEAAYgAQyBwgJEAAYgATSAQg2Mzc4ajBqOagCB7ACAfEFVZe-CiWAKljxBVWXvgolgCpY&sourceid=chrome&ie=UTF-8">
              Read More →
            </a>
          </div>
          <p>{description}</p>
        </article>
      ))}
    </section>
  );
};

export default Blog;
