import React, { useState } from 'react';
import { X, Check } from 'lucide-react';

const PRESET_IMAGES = [
  { id: 'culture', label: 'Festive Culture', url: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80&w=800' },
  { id: 'travel', label: 'Himalayan Travel', url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800' },
  { id: 'history', label: 'Taj Heritage', url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=800' },
  { id: 'tech', label: 'Technology', url: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800' }
];

const CATEGORIES = ['Culture', 'Travel', 'History', 'Society', 'Technology'];

const NewPostModal = ({ isOpen, onClose, onSave }) => {
  if (!isOpen) return null;

  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [selectedImage, setSelectedImage] = useState(PRESET_IMAGES[0].url);
  const [customImage, setCustomImage] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};
    if (!title.trim()) tempErrors.title = 'Title is required';
    else if (title.trim().length < 3) tempErrors.title = 'Title must be at least 3 characters';
    
    if (!excerpt.trim()) tempErrors.excerpt = 'Excerpt is required';
    else if (excerpt.trim().length < 10) tempErrors.excerpt = 'Excerpt must be at least 10 characters';
    
    if (!author.trim()) tempErrors.author = 'Author name is required';
    
    if (!content.trim()) tempErrors.content = 'Content is required';
    else if (content.trim().length < 20) tempErrors.content = 'Content must be at least 20 characters';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const imgUrl = customImage.trim() ? customImage.trim() : selectedImage;

    onSave({
      title: title.trim(),
      excerpt: excerpt.trim(),
      author: author.trim(),
      category,
      image: imgUrl,
      content: content.trim(),
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    });
    
    // reset form
    setTitle('');
    setExcerpt('');
    setAuthor('');
    setCategory(CATEGORIES[0]);
    setSelectedImage(PRESET_IMAGES[0].url);
    setCustomImage('');
    setContent('');
    setErrors({});
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Publish New Article</h2>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, overflow: 'hidden' }}>
          <div className="modal-body">
            <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label htmlFor="post-title">Title *</label>
                <input
                  id="post-title"
                  type="text"
                  className="form-control"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter a catchy title"
                />
                {errors.title && <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.title}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="post-category">Category</label>
                <select
                  id="post-category"
                  className="form-control"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={{ cursor: 'pointer' }}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
              <div className="form-group">
                <label htmlFor="post-author">Author Name *</label>
                <input
                  id="post-author"
                  type="text"
                  className="form-control"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your Name"
                />
                {errors.author && <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.author}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="post-excerpt">Short Excerpt *</label>
                <input
                  id="post-excerpt"
                  type="text"
                  className="form-control"
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="A brief summary of your post"
                />
                {errors.excerpt && <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.excerpt}</span>}
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '1rem' }}>
              <span className="image-presets-label" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Choose Cover Image Preset</span>
              <div className="image-presets-grid">
                {PRESET_IMAGES.map((img) => (
                  <div
                    key={img.id}
                    className={`preset-img-option ${selectedImage === img.url && !customImage ? 'selected' : ''}`}
                    onClick={() => {
                      setSelectedImage(img.url);
                      setCustomImage('');
                    }}
                  >
                    <img src={img.url} alt={img.label} />
                    {selectedImage === img.url && !customImage && (
                      <div className="preset-check-icon">
                        <Check size={10} strokeWidth={3} />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <label htmlFor="post-custom-image" style={{ marginTop: '0.5rem' }}>Or paste custom image URL</label>
              <input
                id="post-custom-image"
                type="text"
                className="form-control"
                value={customImage}
                onChange={(e) => setCustomImage(e.target.value)}
                placeholder="https://images.unsplash.com/... (optional)"
              />
            </div>

            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label htmlFor="post-content">Article Content *</label>
              <textarea
                id="post-content"
                className="form-control"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your beautiful content here... Supports paragraphs."
                rows={5}
              />
              {errors.content && <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.content}</span>}
            </div>
          </div>

          <div className="modal-footer">
            <button 
              type="button" 
              className="btn-load-more" 
              onClick={onClose}
              style={{ padding: '0.5rem 1.25rem', borderRadius: '8px' }}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-subscribe" 
              style={{ background: 'var(--primary)', padding: '0.5rem 1.25rem', borderRadius: '8px' }}
            >
              Publish Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewPostModal;
