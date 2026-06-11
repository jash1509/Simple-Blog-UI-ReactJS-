import React from 'react';
import BlogCard from './BlogCard';

const BlogList = ({ blogs, onSelectBlog, onDeleteBlog, likedBlogs, onToggleLike }) => {
  return (
    <div className="blog-list">
      {blogs.map(blog => (
        <BlogCard 
          key={blog.id} 
          blog={blog} 
          onClick={() => onSelectBlog(blog)} 
          onDelete={onDeleteBlog}
          isBookmarked={likedBlogs?.includes(blog.id)}
          onToggleLike={() => onToggleLike(blog.id)}
        />
      ))}
    </div>
  );
};

export default BlogList;
