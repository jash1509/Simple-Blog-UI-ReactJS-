import React from 'react';
import { Calendar, Clock, Bookmark, Trash2 } from 'lucide-react';

const BlogCard = ({ blog, onClick, onDelete, isBookmarked, onToggleLike }) => {
  const getInitials = (name) => {
    if (!name) return 'A';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  };

  const getCategoryClass = (category) => {
    if (!category) return 'cat-default';
    const cat = category.toLowerCase();
    if (cat === 'travel') return 'cat-travel';
    if (cat === 'history') return 'cat-history';
    if (cat === 'technology' || cat === 'tech') return 'cat-technology';
    if (cat === 'culture') return 'cat-culture';
    return 'cat-default';
  };

  const handleCardClick = (e) => {
    // Prevent navigating if clicking bookmark or delete buttons
    if (e.target.closest('.btn-bookmark') || e.target.closest('.btn-danger-icon')) {
      return;
    }
    onClick();
  };

  return (
    <div className="blog-card" onClick={handleCardClick}>
      <div className="blog-card-image-wrapper">
        <img src={blog.image} alt={blog.title} className="blog-card-image" loading="lazy" />
        <span className="blog-card-category">{blog.category}</span>
      </div>
      <div className="blog-card-content">
        <div className="blog-card-text-top">
          <div className="blog-card-meta-top">
            <span className={`category-text-label ${getCategoryClass(blog.category)}`}>
              {blog.category}
            </span>
          </div>
          <h2 className="blog-card-title">{blog.title}</h2>
          <p className="blog-card-excerpt">{blog.excerpt}</p>
        </div>

        <div className="blog-card-footer">
          <div className="author-info">
            <div className="author-avatar">{getInitials(blog.author)}</div>
            <span className="author-name">{blog.author}</span>
          </div>

          <div className="card-stats">
            <div className="stat-item" title="Publish Date">
              <Calendar size={12} />
              <span>{blog.date}</span>
            </div>
            <div className="stat-item" title="Reading Time">
              <Clock size={12} />
              <span>{blog.readTime || '5 min read'}</span>
            </div>

            {/* Bookmark Button */}
            <button 
              className={`btn-bookmark ${isBookmarked ? 'active' : ''}`}
              onClick={onToggleLike}
              title={isBookmarked ? 'Remove from bookmarks' : 'Add to bookmarks'}
              aria-label="Bookmark post"
            >
              <Bookmark size={14} />
            </button>

            {/* Delete Button (Keep for functionality) */}
            <button
              className="btn-danger-icon delete-card-btn"
              onClick={() => onDelete(blog.id)}
              title="Delete Article"
              aria-label={`Delete ${blog.title}`}
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
