import React, { useState, useEffect } from 'react';
import BlogList from './components/BlogList';
import BlogDetail from './components/BlogDetail';
import NewPostModal from './components/NewPostModal';
import Toast from './components/Toast';
import { 
  Sun, 
  Moon, 
  Globe, 
  Bell, 
  ChevronDown, 
  Home, 
  Grid, 
  Users, 
  TrendingUp, 
  Bookmark, 
  PenTool, 
  Info, 
  Mail, 
  Search,
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  ArrowDown,
  Send,
  Sparkles,
  Award,
  Heart
} from 'lucide-react';
import './index.css';

// Inline SVGs for social media icons
const Facebook = () => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" style={{ display: 'block' }}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const Instagram = () => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const Twitter = () => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor" style={{ display: 'block' }}>
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
  </svg>
);

const Youtube = () => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
  </svg>
);

// Default blogs aligned with India theme
const defaultBlogs = [
  {
    id: 1,
    title: 'The Spirit of India: Unity in Diversity',
    excerpt: "India's diversity is its greatest strength. From languages and festivals to traditions and food, our differences make us beautifully united.",
    content: "India is a land of vast cultural diversity, where people of different religions, languages, and traditions live together in harmony. This 'Unity in Diversity' is the hallmark of Indian civilization.\n\nEvery state in India has its own unique language, attire, cuisine, and festival. In the south, you find serene backwaters and classical dance forms like Kathakali and Bharatanatyam. In the north, you are greeted by the majestic Himalayas and the rich history of the Mughals and Rajputs. The east offers spiritual depth and natural beauty, while the west represents commercial energy and rich folk arts.\n\nYet, despite these differences, a common thread of shared values, warmth, and hospitality unites the entire sub-continent. Festivals like Diwali, Holi, Eid, and Christmas are celebrated with mutual joy. It is this unique capacity to absorb and synthesize different influences that makes Indian culture eternal. Indeed, our differences do not divide us; they make us beautifully united.",
    author: 'Aarav Sharma',
    date: 'May 20, 2024',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=800',
    likes: 48,
    isFeatured: true,
    comments: [
      { id: 1, author: 'Siddharth Roy', text: 'This beautiful article perfectly summarizes what makes India so special.', date: 'May 21, 2024' },
      { id: 2, author: 'Pooja Hegde', text: 'Stunning writeup! Reminds me of how lucky we are to experience so many cultures in one land.', date: 'May 22, 2024' }
    ],
    readTime: '5 min read'
  },
  {
    id: 2,
    title: "Yoga: India's Eternal Gift to Global Wellness",
    excerpt: "Explore the roots of yoga, an ancient practice that harmonizes the mind, body, and spirit, now inspiring millions worldwide.",
    content: "Originating in ancient India thousands of years ago, Yoga is much more than physical postures; it is a holistic lifestyle that balances the mind, body, and spirit.\n\nThe word 'Yoga' is derived from the Sanskrit root 'Yuj', which means to join or to unite. This refers to the union of individual consciousness with universal consciousness. First systematically compiled by Sage Patanjali in the Yoga Sutras, it outlines the eight limbs of yoga, including moral rules (Yama, Niyama), postures (Asana), breath control (Pranayama), and meditation (Dhyana).\n\nToday, Yoga has transcended national borders to become a global wellness phenomenon. Celebrated annually on June 21st as the International Day of Yoga, this ancient practice serves as a tool for stress relief, mental clarity, and physical strength. In our fast-paced modern world, yoga remains one of India's most profound gifts to humanity, reminding us of the importance of inner peace.",
    author: 'Aditi Rao',
    date: 'June 21, 2024',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    likes: 36,
    isFeatured: true,
    comments: [
      { id: 1, author: 'Amit Patel', text: 'Yoga has completely changed my life. Grateful for this ancient wisdom!', date: 'June 22, 2024' }
    ],
    readTime: '4 min read'
  },
  {
    id: 3,
    title: 'The Magic of Spices: A Culinary Expedition',
    excerpt: 'Delve into the rich history of Indian spices that drew world explorers and continue to flavor cuisines across continents.',
    content: "For centuries, India was known as the ultimate land of spices. The lure of black pepper, cardamom, cinnamon, and cloves was so strong that it drew traders and explorers from across the globe, shaping world trade routes and history.\n\nIndian cuisine is globally renowned for its sophisticated use of spices. However, spices are not just about heat; they are about depth of flavor, aroma, and wellness. In traditional Ayurveda, spices like turmeric (Haldi) are valued for anti-inflammatory properties, ginger for digestion, and cumin for immunity. \n\nEvery region in India has its own spice signature. The fiery Chettinad spices of Tamil Nadu, the complex Garam Masalas of the North, and the mustard-based punches of Bengal show how versatile these ingredients are. Exploring Indian spices is a sensory expedition that tells the story of our heritage, geography, and science.",
    author: 'Rohan Mehta',
    date: 'June 15, 2024',
    category: 'Travel',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=800',
    likes: 42,
    isFeatured: true,
    comments: [],
    readTime: '6 min read'
  },
  {
    id: 4,
    title: 'Darjeeling: The Queen of Hills',
    excerpt: 'A perfect getaway into the lap of nature, peace and breathtaking views.',
    content: "Nestled in the lesser Himalayas in West Bengal, Darjeeling is affectionately known as the 'Queen of Hills'. Famous for its lush green tea gardens, majestic views of Mt. Kanchenjunga, and colonial charm, it is a dream destination for travelers.\n\nOne of the main attractions is the Darjeeling Himalayan Railway, a UNESCO World Heritage site, commonly known as the 'Toy Train'. As it chugs slowly through loops and valleys, it offers sweeping panoramas of mountain landscapes. Another unforgettable experience is watching the sunrise from Tiger Hill, where the first rays of the sun paint Mt. Everest and Mt. Kanchenjunga in shades of gold and pink.\n\nOf course, no trip is complete without tasting Darjeeling tea, widely considered the 'Champagne of Teas'. Walking through tea plantations like Happy Valley and tasting fresh brew is an experience that rejuvenates the soul. Darjeeling remains a serene sanctuary away from the hustle of city life.",
    author: 'Priya Iyer',
    date: 'May 18, 2024',
    category: 'Travel',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800',
    likes: 52,
    comments: [
      { id: 1, author: 'Anjali Menon', text: 'Darjeeling is absolutely magical! The tea gardens are stunning.', date: 'May 19, 2024' }
    ],
    readTime: '4 min read'
  },
  {
    id: 5,
    title: 'The Rich Heritage of Rajasthan',
    excerpt: 'Explore the royal history, magnificent forts and vibrant culture of Rajasthan.',
    content: "Rajasthan, the land of kings, is a treasure trove of art, architecture, and heritage. With its grand palaces, massive hill forts, and colorful culture, it offers a peek into India's royal history.\n\nIn Jaipur, the 'Pink City', the Hawa Mahal stands as a unique monument designed for royal ladies to view street festivals without being seen. Udaipur, the 'City of Lakes', houses the stunning Lake Palace situated in the middle of Lake Pichola. Jodhpur, the 'Blue City', is guarded by the mighty Mehrangarh Fort, while Jaisalmer, the 'Golden City', rises from the Thar Desert with its yellow sandstone architecture.\n\nBeyond buildings, Rajasthan is alive with music, puppet shows, folk dances like Ghoomar, and delicious cuisine like Dal Baati Churma. It is a state where history is not confined to textbooks; it is lived every day in the streets, markets, and celebrations.",
    author: 'Rahul Singh',
    date: 'May 16, 2024',
    category: 'History',
    image: 'https://images.unsplash.com/photo-1676444490527-cf8f7894e9f0?auto=format&fit=crop&q=80&w=800',
    likes: 63,
    comments: [],
    readTime: '6 min read'
  },
  {
    id: 6,
    title: "India's Tech Revolution",
    excerpt: 'How India is becoming a global leader in technology and innovation.',
    content: "Over the last few decades, India has transformed from an IT service outsourcing hub into a global powerhouse of technology, startups, and digital innovation.\n\nAt the center of this revolution is Bengaluru, known as the 'Silicon Valley of India', along with tech clusters in Hyderabad, Pune, and Noida. India is home to one of the largest startup ecosystems in the world, with dozens of unicorn companies across fintech, e-commerce, and SaaS.\n\nCrucially, India has pioneered public digital goods. The Unified Payments Interface (UPI) has revolutionized micro-payments, making cashless transactions accessible to street vendors and major retail outlets alike. Additionally, the Indian Space Research Organisation (ISRO) has achieved historic milestones, like the Chandrayaan missions, at a fraction of the cost of global space agencies. The future of tech is being written, and India is leading the charge.",
    author: 'Megha Patel',
    date: 'May 14, 2024',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800',
    likes: 41,
    comments: [],
    readTime: '5 min read'
  },
  {
    id: 7,
    title: 'Festivals That Unite Us',
    excerpt: "A look at India's most colorful and joyful festivals that bring people together.",
    content: "Festivals are the soul of Indian society. Regardless of region or faith, festivals in India are celebrated with high energy, color, and a sense of shared community.\n\nDiwali, the festival of lights, symbolizes the victory of light over darkness and is celebrated with diyas, sweets, and family gatherings. Holi, the festival of colors, welcomes spring with laughter, dry colors, and festive music, bridging social divides. Durga Puja in Bengal displays massive art installations and cultural carnivals, while Eid is celebrated with delicious feasts, prayers, and sharing blessings.\n\nThese celebrations foster a sense of brotherhood and harmony, reminding us that at our core, we share the same values of love, respect, and gratitude. Experiencing an Indian festival is experiencing the pure joy of life.",
    author: 'Karan Verma',
    date: 'May 12, 2024',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80&w=800',
    likes: 75,
    comments: [],
    readTime: '4 min read'
  }
];

const CATEGORIES = ['All', 'Culture', 'Travel', 'History', 'Society', 'Technology'];

function App() {
  const [blogs, setBlogs] = useState(() => {
    const saved = localStorage.getItem('bharatblog_blogs_v3');
    return saved ? JSON.parse(saved) : defaultBlogs;
  });

  const [likedBlogs, setLikedBlogs] = useState(() => {
    const saved = localStorage.getItem('bharatblog_liked_blogs_v3');
    return saved ? JSON.parse(saved) : [1, 4]; // default bookmarks
  });

  const [selectedBlogId, setSelectedBlogId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Home'); // Home, Categories, Authors, Trending, Bookmarks
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  
  const [toasts, setToasts] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('EN');
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [subscribeEmail, setSubscribeEmail] = useState('');
  
  // Featured Post Carousel Index
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Filter featured blogs
  const featuredBlogs = blogs.filter(blog => blog.isFeatured || blog.id <= 3);

  // Sync theme
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  // Featured Carousel Auto-scroll
  useEffect(() => {
    if (selectedBlogId) return; // Stop carousel if reading a blog
    const interval = setInterval(() => {
      setCarouselIndex((prevIndex) => 
        prevIndex === featuredBlogs.length - 1 ? 0 : prevIndex + 1
      );
    }, 6000); // cycle every 6s
    return () => clearInterval(interval);
  }, [featuredBlogs.length, selectedBlogId]);

  // Persist blogs and likes
  useEffect(() => {
    localStorage.setItem('bharatblog_blogs_v3', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem('bharatblog_liked_blogs_v3', JSON.stringify(likedBlogs));
  }, [likedBlogs]);

  // Toast utilities
  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Blog Actions
  const handleSaveBlog = (newBlogData) => {
    const wordCount = newBlogData.content.split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(wordCount / 200));
    
    const newBlog = {
      ...newBlogData,
      id: Math.max(...blogs.map((b) => b.id), 0) + 1,
      likes: 0,
      comments: [],
      readTime: `${minutes} min read`
    };

    setBlogs((prev) => [newBlog, ...prev]);
    setIsModalOpen(false);
    addToast('Article published successfully!', 'success');
  };

  const handleDeleteBlog = (id) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      setBlogs((prev) => prev.filter((b) => b.id !== id));
      if (selectedBlogId === id) {
        setSelectedBlogId(null);
      }
      addToast('Article deleted successfully.', 'info');
    }
  };

  const handleToggleLike = (blogId) => {
    const hasLiked = likedBlogs.includes(blogId);
    
    setLikedBlogs((prev) => 
      hasLiked ? prev.filter((id) => id !== blogId) : [...prev, blogId]
    );

    setBlogs((prev) =>
      prev.map((blog) => {
        if (blog.id === blogId) {
          return {
            ...blog,
            likes: hasLiked ? Math.max(0, blog.likes - 1) : blog.likes + 1
          };
        }
        return blog;
      })
    );

    if (hasLiked) {
      addToast('Removed from bookmarks.', 'info');
    } else {
      addToast('Added to bookmarks!', 'success');
    }
  };

  const handleAddComment = (blogId, commentData) => {
    const newComment = {
      id: Date.now(),
      author: commentData.author,
      text: commentData.text,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    };

    setBlogs((prev) =>
      prev.map((blog) => {
        if (blog.id === blogId) {
          return {
            ...blog,
            comments: [...blog.comments, newComment]
          };
        }
        return blog;
      })
    );
    addToast('Comment posted successfully!', 'success');
  };

  const handleDeleteComment = (blogId, commentId) => {
    setBlogs((prev) =>
      prev.map((blog) => {
        if (blog.id === blogId) {
          return {
            ...blog,
            comments: blog.comments.filter((c) => c.id !== commentId)
          };
        }
        return blog;
      })
    );
    addToast('Comment deleted.', 'info');
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!subscribeEmail.trim()) return;
    addToast('Successfully subscribed to newsletter!', 'success');
    setSubscribeEmail('');
  };

  // Tab Filtering & Sorting Logic
  let displayBlogs = [...blogs];

  // Apply tab filter/sort
  if (activeTab === 'Bookmarks') {
    displayBlogs = displayBlogs.filter((blog) => likedBlogs.includes(blog.id));
  } else if (activeTab === 'Trending') {
    displayBlogs = displayBlogs.sort((a, b) => b.likes - a.likes);
  }

  // Apply Category selection
  if (selectedCategory !== 'All') {
    displayBlogs = displayBlogs.filter((blog) => blog.category === selectedCategory);
  }

  // Apply Search Query filter
  if (searchQuery.trim() !== '') {
    const query = searchQuery.toLowerCase();
    displayBlogs = displayBlogs.filter((blog) => 
      blog.title.toLowerCase().includes(query) ||
      blog.excerpt.toLowerCase().includes(query) ||
      blog.content.toLowerCase().includes(query) ||
      blog.author.toLowerCase().includes(query)
    );
  }

  const selectedBlog = blogs.find((b) => b.id === selectedBlogId);

  // Count blogs per category for the widget
  const getCategoryCount = (catName) => {
    return blogs.filter(b => b.category === catName).length;
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="logo-section" onClick={() => { setSelectedBlogId(null); setActiveTab('Home'); setSelectedCategory('All'); }}>
          {/* Stylized Lotus SVG */}
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 10 C35 35, 10 40, 10 60 C10 85, 40 90, 50 90 C60 90, 90 85, 90 60 C90 40, 65 35, 50 10 Z" fill="none" stroke="currentColor" strokeWidth="4" />
            <path d="M50 20 C40 40, 25 45, 25 60 C25 78, 45 80, 50 80 C55 80, 75 78, 75 60 C75 45, 60 40, 50 20 Z" fill="none" stroke="currentColor" strokeWidth="4" />
            <path d="M50 35 C45 48, 38 52, 38 60 C38 72, 48 73, 50 73 C52 73, 62 72, 62 60 C62 52, 55 48, 50 35 Z" fill="currentColor" />
          </svg>
          <div className="logo-text-wrapper">
            <span className="app-title">
              <span className="title-bharat">Bharat</span>
              <span className="title-blog">Blog</span>
            </span>
            <span className="app-subtitle">Inspiring India, Every Day</span>
          </div>
        </div>

        {/* Center search bar (in header) */}
        {!selectedBlog && (
          <div className="header-search">
            <input
              type="text"
              className="header-search-input"
              placeholder="Search articles, topics or authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="header-search-icon" />
          </div>
        )}

        {/* Right header actions */}
        <div className="header-actions">
          {/* Theme Toggler */}
          <button className="header-btn" onClick={() => setDarkMode(!darkMode)} title="Toggle theme">
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Language Selector */}
          <div className="lang-selector" onClick={() => setShowLangDropdown(!showLangDropdown)}>
            <Globe />
            <span>{language}</span>
            <ChevronDown size={12} />
            {showLangDropdown && (
              <div className="lang-dropdown">
                <button className="lang-option" onClick={() => { setLanguage('EN'); addToast('Language set to English', 'info'); }}>English (EN)</button>
                <button className="lang-option" onClick={() => { setLanguage('HI'); addToast('Hindi language loaded (Mock)', 'info'); }}>हिन्दी (HI)</button>
              </div>
            )}
          </div>

          {/* Notification Bell */}
          <div className="notification-bell-wrapper">
            <button className="header-btn" onClick={() => setShowNotifications(!showNotifications)} title="Notifications">
              <Bell size={18} />
              <span className="bell-badge"></span>
            </button>
            {showNotifications && (
              <div className="notifications-dropdown">
                <h4 className="notifications-title">Recent Updates</h4>
                <p className="notification-item">🇮🇳 Welcome to BharatBlog! Explore inspiring articles.</p>
                <p className="notification-item" style={{ background: 'var(--bg-canvas)', border: 'none' }}>No new notifications</p>
              </div>
            )}
          </div>

          {/* User profile avatar */}
          <div className="user-avatar" title="My Profile" onClick={() => addToast('Logged in as Aarav Sharma', 'info')}>
            A
          </div>
        </div>
      </header>

      {/* Main Grid Layout */}
      <div className="app-main-grid">
        {/* Left Sidebar */}
        <aside className="app-sidebar">
          <ul className="sidebar-menu">
            <li>
              <button 
                className={`sidebar-item-btn ${activeTab === 'Home' && !selectedBlogId ? 'active' : ''}`}
                onClick={() => { setSelectedBlogId(null); setActiveTab('Home'); setSelectedCategory('All'); }}
              >
                <Home />
                <span>Home</span>
              </button>
            </li>
            <li>
              <button 
                className={`sidebar-item-btn ${activeTab === 'Categories' ? 'active' : ''}`}
                onClick={() => { setSelectedBlogId(null); setActiveTab('Categories'); }}
              >
                <Grid />
                <span>Categories</span>
              </button>
            </li>
            <li>
              <button 
                className={`sidebar-item-btn ${activeTab === 'Authors' ? 'active' : ''}`}
                onClick={() => { setSelectedBlogId(null); setActiveTab('Authors'); }}
              >
                <Users />
                <span>Authors</span>
              </button>
            </li>
            <li>
              <button 
                className={`sidebar-item-btn ${activeTab === 'Trending' ? 'active' : ''}`}
                onClick={() => { setSelectedBlogId(null); setActiveTab('Trending'); }}
              >
                <TrendingUp />
                <span>Trending</span>
              </button>
            </li>
            <li>
              <button 
                className={`sidebar-item-btn ${activeTab === 'Bookmarks' ? 'active' : ''}`}
                onClick={() => { setSelectedBlogId(null); setActiveTab('Bookmarks'); }}
              >
                <Bookmark />
                <span>Bookmarks</span>
              </button>
            </li>
            <li>
              <button 
                className="sidebar-item-btn"
                onClick={() => setIsModalOpen(true)}
              >
                <PenTool />
                <span>Write</span>
              </button>
            </li>
            <li>
              <button 
                className="sidebar-item-btn"
                onClick={() => setIsAboutOpen(true)}
              >
                <Info />
                <span>About Us</span>
              </button>
            </li>
            <li>
              <button 
                className="sidebar-item-btn"
                onClick={() => setIsContactOpen(true)}
              >
                <Mail />
                <span>Contact Us</span>
              </button>
            </li>
          </ul>

          {/* Sidebar Decoration Card */}
          <div className="sidebar-decor-card">
            <div className="sidebar-decor-image">
              {/* Taj Mahal Sketch SVG */}
              <svg viewBox="0 0 100 60">
                <path d="M42 30 C 42 20, 58 20, 58 30 L 58 36 L 42 36 Z" stroke="currentColor" strokeWidth="0.75" />
                <path d="M34 33 C 34 26, 40 26, 40 33 L 40 36 L 34 36 Z" stroke="currentColor" strokeWidth="0.75" />
                <path d="M60 33 C 60 26, 66 26, 66 33 L 66 36 L 60 36 Z" stroke="currentColor" strokeWidth="0.75" />
                <rect x="30" y="36" width="40" height="14" rx="1" stroke="currentColor" strokeWidth="0.75" />
                <path d="M46 50 L 46 42 C 46 40, 54 40, 54 42 L 54 50" stroke="currentColor" strokeWidth="0.75" />
                <line x1="24" y1="50" x2="24" y2="20" stroke="currentColor" strokeWidth="0.75" />
                <path d="M22 20 L 26 20 L 24 18 Z" stroke="currentColor" strokeWidth="0.75" />
                <line x1="76" y1="50" x2="76" y2="20" stroke="currentColor" strokeWidth="0.75" />
                <path d="M74 20 L 78 20 L 76 18 Z" stroke="currentColor" strokeWidth="0.75" />
                <line x1="15" y1="50" x2="85" y2="50" stroke="currentColor" strokeWidth="0.75" />
              </svg>
            </div>
            <span className="sidebar-decor-title">
              <Heart size={14} /> Incredible India
            </span>
            <div className="sidebar-socials">
              <a href="#" className="social-link"><Facebook /></a>
              <a href="#" className="social-link"><Instagram /></a>
              <a href="#" className="social-link"><Twitter /></a>
              <a href="#" className="social-link"><Youtube /></a>
            </div>
          </div>
        </aside>

        {/* Center Main Content or Details View */}
        <main className="center-content" style={{ gridColumn: selectedBlog ? 'span 2' : 'span 1' }}>
          {selectedBlog ? (
            <BlogDetail
              blog={selectedBlog}
              liked={likedBlogs.includes(selectedBlog.id)}
              onBack={() => setSelectedBlogId(null)}
              onToggleLike={() => handleToggleLike(selectedBlog.id)}
              onAddComment={(comment) => handleAddComment(selectedBlog.id, comment)}
              onDeleteComment={(commentId) => handleDeleteComment(selectedBlog.id, commentId)}
              onShare={() => addToast('Link copied to clipboard!', 'success')}
            />
          ) : (
            <>
              {/* Categories Navigation (only shown if tab is Categories) */}
              {activeTab === 'Categories' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="section-header">
                    <h2 className="section-title">Browse Categories</h2>
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    {CATEGORIES.map(cat => (
                      <button
                        key={cat}
                        className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(cat)}
                        style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Authors list (only shown if tab is Authors) */}
              {activeTab === 'Authors' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div className="section-header">
                    <h2 className="section-title">Our Authors</h2>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
                    {Array.from(new Set(blogs.map(b => b.author))).map((authorName, index) => (
                      <div key={authorName} className="widget-card" style={{ gap: '0.5rem', alignItems: 'center', textAlign: 'center' }}>
                        <div className="user-avatar" style={{ width: 50, height: 50, fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                          {authorName[0]}
                        </div>
                        <h4 style={{ fontWeight: 800 }}>{authorName}</h4>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {blogs.filter(b => b.author === authorName).length} Articles published
                        </p>
                        <button 
                          className="btn-read-more" 
                          style={{ padding: '0.35rem 1rem', fontSize: '0.75rem', marginTop: '0.5rem', boxShadow: 'none' }}
                          onClick={() => {
                            setSearchQuery(authorName);
                            setActiveTab('Home');
                          }}
                        >
                          View Posts
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Home Default View (Carousel + Posts) */}
              {activeTab !== 'Authors' && activeTab !== 'Categories' && (
                <>
                  {/* Featured Post Carousel */}
                  {featuredBlogs.length > 0 && !searchQuery && selectedCategory === 'All' && activeTab === 'Home' && (
                    <div className="featured-carousel-wrapper">
                      <div className="featured-carousel-inner">
                        {featuredBlogs.map((blog, idx) => (
                          <div 
                            key={blog.id} 
                            className={`featured-slide ${carouselIndex === idx ? 'active' : ''}`}
                          >
                            <div className="featured-info">
                              <span className="featured-label">Featured Post</span>
                              <h2 className="featured-title">{blog.title}</h2>
                              <p className="featured-excerpt">{blog.excerpt}</p>
                              <div className="featured-meta">
                                <span className="meta-item"><Users size={14} /> {blog.author}</span>
                                <span className="meta-item"><Calendar size={14} /> {blog.date}</span>
                                <span className="meta-item"><Clock size={14} /> {blog.readTime || '5 min read'}</span>
                              </div>
                              <button 
                                className="btn-read-more" 
                                onClick={() => setSelectedBlogId(blog.id)}
                              >
                                <span>Read More</span>
                                <ArrowRight size={16} />
                              </button>
                            </div>
                            <div className="featured-illustration">
                              <img src={blog.image} alt={blog.title} />
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="carousel-indicators">
                        {featuredBlogs.map((_, idx) => (
                          <button 
                            key={idx}
                            className={`indicator-dot ${carouselIndex === idx ? 'active' : ''}`}
                            onClick={() => setCarouselIndex(idx)}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Latest Posts Title */}
                  <div>
                    <div className="section-header">
                      <h2 className="section-title">
                        {activeTab === 'Bookmarks' ? 'My Bookmarks' : activeTab === 'Trending' ? 'Trending Articles' : 'Latest Posts'}
                      </h2>
                      {activeTab === 'Home' && !searchQuery && selectedCategory === 'All' && (
                        <a href="#" className="section-link" onClick={(e) => { e.preventDefault(); setActiveTab('Trending'); }}>
                          <span>View all</span>
                          <ArrowRight size={14} />
                        </a>
                      )}
                    </div>

                    {/* Blog Card List */}
                    {displayBlogs.length > 0 ? (
                      <>
                        <BlogList
                          blogs={displayBlogs}
                          onSelectBlog={(blog) => setSelectedBlogId(blog.id)}
                          onDeleteBlog={handleDeleteBlog}
                          likedBlogs={likedBlogs}
                          onToggleLike={handleToggleLike}
                        />
                        <div className="load-more-container">
                          <button className="btn-load-more" onClick={() => addToast('Loaded all latest posts.', 'info')}>
                            <span>Load More Posts</span>
                            <ArrowDown size={14} />
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="widget-card" style={{ padding: '3rem', textAlign: 'center', alignItems: 'center' }}>
                        <BookOpen size={48} style={{ color: 'var(--text-muted)', opacity: 0.5, marginBottom: '1rem' }} />
                        <h3>No Articles Found</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '300px', margin: '0 auto 1rem auto' }}>
                          We couldn't find any articles matching this tab, filter, or search criteria.
                        </p>
                        <button 
                          className="btn-read-more" 
                          onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setActiveTab('Home'); }}
                          style={{ boxShadow: 'none' }}
                        >
                          Reset Filters
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </>
          )}
        </main>

        {/* Right Sidebar (Only shown if no blog is selected) */}
        {!selectedBlog && (
          <aside className="app-widgets">
            {/* Popular Categories Widget */}
            <div className="widget-card">
              <h3 className="widget-title">Popular Categories</h3>
              <div className="widget-categories-list">
                <div className="widget-category-item" onClick={() => { setSelectedCategory('Culture'); setActiveTab('Home'); }}>
                  <div className="widget-cat-left">
                    <div className="widget-cat-icon icon-bg-culture">
                      <Sparkles size={16} />
                    </div>
                    <span className="widget-cat-name">Culture</span>
                  </div>
                  <span className="widget-cat-count">{getCategoryCount('Culture') + 2}</span> {/* Add virtual items for display */}
                </div>

                <div className="widget-category-item" onClick={() => { setSelectedCategory('Travel'); setActiveTab('Home'); }}>
                  <div className="widget-cat-left">
                    <div className="widget-cat-icon icon-bg-travel">
                      <Grid size={16} />
                    </div>
                    <span className="widget-cat-name">Travel</span>
                  </div>
                  <span className="widget-cat-count">{getCategoryCount('Travel') + 1}</span>
                </div>

                <div className="widget-category-item" onClick={() => { setSelectedCategory('History'); setActiveTab('Home'); }}>
                  <div className="widget-cat-left">
                    <div className="widget-cat-icon icon-bg-history">
                      <Award size={16} />
                    </div>
                    <span className="widget-cat-name">History</span>
                  </div>
                  <span className="widget-cat-count">{getCategoryCount('History') + 3}</span>
                </div>

                <div className="widget-category-item" onClick={() => { setSelectedCategory('Society'); setActiveTab('Home'); }}>
                  <div className="widget-cat-left">
                    <div className="widget-cat-icon icon-bg-society">
                      <Users size={16} />
                    </div>
                    <span className="widget-cat-name">Society</span>
                  </div>
                  <span className="widget-cat-count">{getCategoryCount('Society') + 1}</span>
                </div>

                <div className="widget-category-item" onClick={() => { setSelectedCategory('Technology'); setActiveTab('Home'); }}>
                  <div className="widget-cat-left">
                    <div className="widget-cat-icon icon-bg-technology">
                      <TrendingUp size={16} />
                    </div>
                    <span className="widget-cat-name">Technology</span>
                  </div>
                  <span className="widget-cat-count">{getCategoryCount('Technology') + 2}</span>
                </div>
              </div>
              <a href="#" className="widget-footer-link" onClick={(e) => { e.preventDefault(); setActiveTab('Categories'); }}>
                <span>View all categories</span>
                <ArrowRight size={14} />
              </a>
            </div>

            {/* Quote of the Day Widget */}
            <div className="widget-card widget-quote-box">
              <span className="quote-icon">“</span>
              <p className="quote-text">Where the mind is without fear and the head is held high.</p>
              <span className="quote-author">— Rabindranath Tagore</span>
              
              {/* Lotus Watermark */}
              <svg className="quote-watermark" viewBox="0 0 100 100">
                <path d="M50 10 C35 35, 10 40, 10 60 C10 85, 40 90, 50 90 C60 90, 90 85, 90 60 C90 40, 65 35, 50 10 Z" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M50 25 C42 42, 28 48, 28 60 C28 75, 45 76, 50 76 C55 76, 72 75, 72 60 C72 48, 58 42, 50 25 Z" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>

            {/* Subscribe to Newsletter Widget */}
            <div className="widget-card widget-subscribe">
              <h3 className="widget-title">Subscribe to Newsletter</h3>
              <p className="widget-subscribe-desc">Get the best stories from India delivered to your inbox.</p>
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="Enter your email"
                  required
                  value={subscribeEmail}
                  onChange={(e) => setSubscribeEmail(e.target.value)}
                />
                <button type="submit" className="btn-subscribe">
                  <span>Subscribe</span>
                  <Send size={12} />
                </button>
              </form>

              {/* Taj Mahal Watermark */}
              <div className="subscribe-watermark">
                <svg viewBox="0 0 100 60">
                  <path d="M42 30 C 42 20, 58 20, 58 30 L 58 36 L 42 36 Z" stroke="currentColor" strokeWidth="0.5" />
                  <path d="M34 33 C 34 26, 40 26, 40 33 L 40 36 L 34 36 Z" stroke="currentColor" strokeWidth="0.5" />
                  <path d="M60 33 C 60 26, 66 26, 66 33 L 66 36 L 60 36 Z" stroke="currentColor" strokeWidth="0.5" />
                  <rect x="30" y="36" width="40" height="14" rx="1" stroke="currentColor" strokeWidth="0.5" />
                  <path d="M46 50 L 46 42 C 46 40, 54 40, 54 42 L 54 50" stroke="currentColor" strokeWidth="0.5" />
                  <line x1="24" y1="50" x2="24" y2="20" stroke="currentColor" strokeWidth="0.5" />
                  <line x1="76" y1="50" x2="76" y2="20" stroke="currentColor" strokeWidth="0.5" />
                  <line x1="15" y1="50" x2="85" y2="50" stroke="currentColor" strokeWidth="0.5" />
                </svg>
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              {/* Lotus SVG */}
              <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 10 C35 35, 10 40, 10 60 C10 85, 40 90, 50 90 C60 90, 90 85, 90 60 C90 40, 65 35, 50 10 Z" fill="none" stroke="currentColor" strokeWidth="4" />
                <path d="M50 20 C40 40, 25 45, 25 60 C25 78, 45 80, 50 80 C55 80, 75 78, 75 60 C75 45, 60 40, 50 20 Z" fill="none" stroke="currentColor" strokeWidth="4" />
                <path d="M50 35 C45 48, 38 52, 38 60 C38 72, 48 73, 50 73 C52 73, 62 72, 62 60 C62 52, 55 48, 50 35 Z" fill="currentColor" />
              </svg>
              <span className="footer-logo-title">
                <span className="title-bharat">Bharat</span>
                <span className="title-blog">Blog</span>
              </span>
            </div>
            <p className="footer-desc">Inspiring stories about India's culture, people, places and progress.</p>
          </div>
          <div className="footer-links">
            <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); setIsAboutOpen(true); }}>About Us</a>
            <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); setIsModalOpen(true); }}>Write for Us</a>
            <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); addToast('Privacy Policy (Mock)', 'info'); }}>Privacy Policy</a>
            <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); addToast('Terms & Conditions (Mock)', 'info'); }}>Terms & Conditions</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; 2024 BharatBlog. All rights reserved.</span>
          <span>Made with ❤️ in India</span>
        </div>
      </footer>

      {/* Write Article Modal */}
      <NewPostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveBlog}
      />

      {/* About Us Modal */}
      {isAboutOpen && (
        <div className="modal-overlay" onClick={() => setIsAboutOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">About BharatBlog</h2>
              <button className="modal-close-btn" onClick={() => setIsAboutOpen(false)}>
                <ChevronDown style={{ transform: 'rotate(90deg)' }} />
              </button>
            </div>
            <div className="modal-body about-box">
              <p>Welcome to <strong>BharatBlog</strong>, a place dedicated to celebrating and documenting the inspiring stories of India.</p>
              <p>From our rich historic roots and diverse cultural heritage to our modern technological strides and travel destinations, BharatBlog is designed to bring you the best and most high-quality insights on all things Indian.</p>
              <p>Our mission is to foster community, highlight progress, and share knowledge daily. We invite writers, travelers, researchers, and technology enthusiasts to publish articles and build discussion.</p>
            </div>
            <div className="modal-footer">
              <button className="btn-subscribe" style={{ background: 'var(--primary)' }} onClick={() => setIsAboutOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Contact Us Modal */}
      {isContactOpen && (
        <div className="modal-overlay" onClick={() => setIsContactOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Contact Us</h2>
              <button className="modal-close-btn" onClick={() => setIsContactOpen(false)}>
                <ChevronDown style={{ transform: 'rotate(90deg)' }} />
              </button>
            </div>
            <div className="modal-body contact-box">
              <p>Have any questions, suggestions, or feedback? We'd love to hear from you!</p>
              <form onSubmit={(e) => { e.preventDefault(); addToast('Message sent successfully!', 'success'); setIsContactOpen(false); }} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
                <div className="form-group">
                  <label>Name</label>
                  <input type="text" className="form-control" placeholder="Enter your name" required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" className="form-control" placeholder="Enter your email" required />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea className="form-control" placeholder="Enter your message here..." rows={4} required></textarea>
                </div>
                <button type="submit" className="btn-subscribe" style={{ background: 'var(--primary)', marginTop: '0.5rem' }}>
                  <span>Send Message</span>
                  <Send size={12} />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Toasts overlay */}
      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

export default App;
