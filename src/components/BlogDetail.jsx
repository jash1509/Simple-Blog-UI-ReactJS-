import React, { useState } from 'react';
import { ChevronLeft, Heart, Share2, MessageSquare, Trash2, Send } from 'lucide-react';

const BlogDetail = ({
  blog,
  liked,
  onBack,
  onToggleLike,
  onAddComment,
  onDeleteComment,
  onShare
}) => {
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentText, setCommentText] = useState('');
  const [error, setError] = useState('');

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  };

  const handleShareClick = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      onShare();
    });
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentAuthor.trim() || !commentText.trim()) {
      setError('Both name and comment are required.');
      return;
    }

    onAddComment({
      author: commentAuthor.trim(),
      text: commentText.trim()
    });

    setCommentAuthor('');
    setCommentText('');
    setError('');
  };

  const paragraphs = blog.content.split('\n');

  return (
    <article className="blog-detail">
      <div className="back-button-wrapper">
        <button className="back-btn" onClick={onBack}>
          <ChevronLeft size={16} />
          <span>Back to Articles</span>
        </button>
      </div>

      <span className="blog-detail-category">{blog.category}</span>
      <h1 className="blog-detail-title">{blog.title}</h1>

      <div className="blog-detail-meta">
        <div className="detail-author-card">
          <div className="detail-author-avatar">{getInitials(blog.author)}</div>
          <div>
            <div className="detail-author-name">{blog.author}</div>
            <div className="detail-author-date">
              Published on {blog.date} &bull; {blog.readTime || '5 min read'}
            </div>
          </div>
        </div>

        <div className="detail-actions">
          <button
            className={`action-btn ${liked ? 'liked' : ''}`}
            onClick={onToggleLike}
            title={liked ? 'Unlike post' : 'Like post'}
          >
            <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
            <span>{blog.likes}</span>
          </button>

          <button className="action-btn" onClick={handleShareClick} title="Share article">
            <Share2 size={16} />
            <span>Share</span>
          </button>
        </div>
      </div>

      <div className="blog-detail-image-wrapper">
        <img src={blog.image} alt={blog.title} className="blog-detail-image" />
      </div>

      <div className="blog-detail-content">
        {paragraphs.map((p, idx) => {
          if (!p.trim()) return null;
          return <p key={idx}>{p}</p>;
        })}
      </div>

      <section className="comments-section">
        <h2 className="comments-title">
          <MessageSquare size={20} />
          <span>Discussion</span>
          <span className="comments-count">{blog.comments.length}</span>
        </h2>

        {/* Comment Input Form */}
        <form onSubmit={handleCommentSubmit} className="comment-form">
          <h3 className="comment-form-title">Join the discussion</h3>
          
          <div className="form-group">
            <label htmlFor="comment-author">Name</label>
            <input
              id="comment-author"
              type="text"
              className="form-control"
              placeholder="Enter your name"
              value={commentAuthor}
              onChange={(e) => setCommentAuthor(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label htmlFor="comment-text">Comment</label>
            <textarea
              id="comment-text"
              className="form-control"
              placeholder="What are your thoughts on this article?"
              rows={4}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
          </div>

          {error && <span style={{ color: '#ef4444', fontSize: '0.8rem', display: 'block', marginTop: '0.5rem' }}>{error}</span>}

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <button type="submit" className="btn-post-comment">
              <Send size={12} />
              <span>Post Comment</span>
            </button>
          </div>
        </form>

        {/* Comments List */}
        <div className="comments-list">
          {blog.comments.length > 0 ? (
            blog.comments.map((comment) => (
              <div key={comment.id} className="comment-item">
                <div className="comment-avatar">{getInitials(comment.author)}</div>
                <div className="comment-body">
                  <div className="comment-meta">
                    <span className="comment-author">{comment.author}</span>
                    <span className="comment-date">{comment.date}</span>
                  </div>
                  <p className="comment-text">{comment.text}</p>
                </div>
                <button
                  className="btn-danger-icon delete-card-btn"
                  onClick={() => onDeleteComment(comment.id)}
                  title="Delete Comment"
                  style={{ position: 'absolute', top: '1rem', right: '1rem' }}
                  aria-label="Delete comment"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          ) : (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0', fontSize: '0.9rem' }}>
              No comments yet. Be the first to share your thoughts!
            </p>
          )}
        </div>
      </section>
    </article>
  );
};

export default BlogDetail;
