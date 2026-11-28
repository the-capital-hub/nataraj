import React, { useMemo, useState } from "react";
import {
  Search,
  BookOpen,
  Home,
  CalendarDays,
  UserRound,
  Tag,
  ArrowRight,
  Grid2X2,
  Bone,
  Activity,
  Dumbbell,
  HeartPulse,
  ChevronDown,
  CalendarCheck,
  ArrowUpRight,
} from "lucide-react";

import "./Blogs.css";
import blogArticles from "./blogArticles";

const categories = [
  { name: "All Articles", icon: Grid2X2 },
  { name: "Knee Health", icon: Bone },
  { name: "Shoulder", icon: Activity },
  { name: "Sports Injuries", icon: Dumbbell },
  { name: "Orthopaedics", icon: HeartPulse },
  { name: "Joint Care", icon: Bone },
];

function formatDate(value) {
  if (!value) return "Date not listed";

  const [day, month, year] = value.split("/");
  const date = new Date(`${year}-${month}-${day}T00:00:00`);

  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
}

function BlogMeta({ article, featured = false }) {
  return (
    <div className={`blog-meta ${featured ? "featured-meta" : ""}`}>
      <span>
        <CalendarDays size={14} />
        {formatDate(article.date)}
      </span>

      <span>
        <UserRound size={14} />
        {article.author}
      </span>

      {!featured && (
        <span className="blog-meta-category">
          <Tag size={13} />
          {article.category}
        </span>
      )}
    </div>
  );
}

export default function Blogs() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const [visibleCount, setVisibleCount] = useState(9);

  const featured = blogArticles[0];

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase();

    return blogArticles.filter((article) => {
      const categoryMatch =
        activeCategory === "All Articles" ||
        article.category === activeCategory;

      const searchMatch =
        !query ||
        article.title?.toLowerCase().includes(query) ||
        article.description?.toLowerCase().includes(query) ||
        article.category?.toLowerCase().includes(query);

      return categoryMatch && searchMatch;
    });
  }, [search, activeCategory]);

  const showFeatured =
    featured &&
    activeCategory === "All Articles" &&
    !search.trim();

  const list = filteredArticles.filter(
    (article) => !showFeatured || article.url !== featured?.url
  );

  const visibleArticles = list.slice(0, visibleCount);

  const handleCategory = (category) => {
    setActiveCategory(category);
    setVisibleCount(9);
  };

  const handleSearch = (event) => {
    setSearch(event.target.value);
    setVisibleCount(9);
  };

  return (
    <main className="blogs-page">
      {/* HERO */}
      <section className="blogs-hero">
        <div className="blogs-hero__image">
          {featured?.image && (
            <img src={featured.image} alt="" aria-hidden="true" />
          )}
        </div>

        <div className="blogs-hero__overlay" />

        <div className="blogs-hero__inner">
          <span className="blogs-eyebrow">
            <BookOpen size={15} />
            BLOGS &amp; ARTICLES
          </span>

          <h1>
            Expert Insights on
            <span>Knee, Shoulder &amp; Joint Health</span>
          </h1>

          <p>
            Evidence based articles, practical tips and specialist guidance
            from Dr. Nataraj H M.
          </p>

          <form
            className="blogs-search"
            onSubmit={(event) => event.preventDefault()}
          >
            <Search size={20} />

            <input
              type="search"
              value={search}
              onChange={handleSearch}
              placeholder="Search articles, conditions, or topics..."
              aria-label="Search articles"
            />

            {search && (
              <button
                className="blogs-search-clear"
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}

            <button className="blogs-search-submit" type="submit">
              Search
            </button>
          </form>
        </div>

        <div className="blogs-hero__curve" />
      </section>

      <div className="blogs-container">
        {/* BREADCRUMB */}
        <div className="blogs-breadcrumb">
          <div className="blogs-breadcrumb__left">
            <Home size={16} />
            <a href="/">Home</a>
            <span className="breadcrumb-arrow">›</span>
            <span>Blogs &amp; Articles</span>
          </div>

          <span className="blogs-count">
            {blogArticles.length} Articles
          </span>
        </div>

        {/* FEATURED ARTICLE */}
        {showFeatured && (
          <section className="featured-blog">
            <a
              className="featured-blog__image"
              href={featured.url}
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={featured.image}
                alt={featured.title}
                loading="eager"
              />
              <span className="featured-image-label">
                Featured Story
              </span>
            </a>

            <div className="featured-blog__content">
              <span className="featured-label">
                <BookOpen size={15} />
                FEATURED ARTICLE
              </span>

              <BlogMeta article={featured} featured />

              <h2>{featured.title}</h2>

              <p>{featured.description}</p>

              <a
                className="blog-read-button"
                href={featured.url}
                target="_blank"
                rel="noreferrer"
              >
                Read Article
                <ArrowRight size={18} />
              </a>
            </div>
          </section>
        )}

        {/* ARTICLE LISTING */}
        <section className="blog-listing">
          <div className="blog-listing__heading">
            <div>
              <span className="blogs-section-kicker">
                KNOWLEDGE FOR BETTER MOVEMENT
              </span>

              <h2>
                Explore Our <span>Articles</span>
              </h2>
            </div>

            <p>
              Showing {filteredArticles.length} published articles
            </p>
          </div>

          {/* CATEGORY FILTERS */}
          <div
            className="blog-filters"
            role="group"
            aria-label="Filter articles by category"
          >
            {categories.map(({ name, icon: Icon }) => (
              <button
                type="button"
                key={name}
                className={activeCategory === name ? "active" : ""}
                onClick={() => handleCategory(name)}
              >
                <Icon size={19} />
                <span>{name}</span>
              </button>
            ))}
          </div>

          {/* ARTICLE GRID */}
          {visibleArticles.length > 0 ? (
            <div className="blog-grid">
              {visibleArticles.map((article) => (
                <article className="blog-card" key={article.url}>
                  <a
                    className="blog-card__image"
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                    />

                    <span className="blog-card__category">
                      {article.category}
                    </span>

                    <span className="blog-card__image-arrow">
                      <ArrowUpRight size={18} />
                    </span>
                  </a>

                  <div className="blog-card__body">
                    <BlogMeta article={article} />

                    <h3>
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {article.title}
                      </a>
                    </h3>

                    {article.description && (
                      <p>{article.description}</p>
                    )}

                    <a
                      className="blog-read-link"
                      href={article.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Read Article
                      <ArrowRight size={17} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="blogs-empty">
              <Search size={32} />
              <h3>No matching articles found</h3>
              <p>
                Try another search term or select a different category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  handleCategory("All Articles");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* LOAD MORE */}
          {list.length > visibleCount && (
            <div className="blogs-load-more">
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((count) => count + 9)
                }
              >
                Load More Articles
                <ChevronDown size={18} />
              </button>
            </div>
          )}
        </section>

        {/* APPOINTMENT CTA */}
        <section className="blogs-cta">
          <div className="blogs-cta__icon">
            <CalendarCheck size={34} />
          </div>

          <div className="blogs-cta__content">
            <h2>
              Have a question about your joint health?
            </h2>

            <p>
              Get expert guidance and a personalised treatment plan.
            </p>
          </div>

          <a href="/appointment">
            Book an Appointment
            <ArrowRight size={19} />
          </a>
        </section>

        <p className="blogs-disclaimer">
          <span>ⓘ</span>
          Educational content is for general awareness and should be
          medically reviewed before publishing.
        </p>
      </div>
    </main>
  );
}