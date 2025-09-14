import React, { useState } from 'react';

const posts = [
  { id: 1, title: 'Launching WingCafe Portal', excerpt: 'A brief journey into designing our local cafe inventory system.', content: 'Detailed content about launching the portal goes here.' },
  { id: 2, title: 'AR in Local Cafes', excerpt: 'Exploring how augmented reality can enhance menu experiences in Lesotho.', content: 'This blog discusses the potential of AR in improving customer engagement.' },
  { id: 3, title: 'Custom Offers for Customers', excerpt: 'Leveraging preferences to provide tailored recommendations.', content: 'This post elaborates on how data can be used to enhance customer satisfaction.' },
];

export default function MyBlog({ onClose }) {
  const [selectedPost, setSelectedPost] = useState(null);

  const handleOpenPost = (id) => {
    const post = posts.find(p => p.id === id);
    setSelectedPost(post);
  };

  const handleClosePost = () => {
    setSelectedPost(null);
    onClose && onClose();
  };

  return (
    <div className="myblog-container">
      {!selectedPost ? (
        <>
          <h2>My Blog</h2>
          {posts.map(p => (
            <div key={p.id} className="myblog-post">
              <h4>{p.title}</h4>
              <div className="excerpt">{p.excerpt}</div>
              <button className="btn" onClick={() => handleOpenPost(p.id)}>Read More</button>
            </div>
          ))}
        </>
      ) : (
        <div className="myblog-post-detail">
          <h2>{selectedPost.title}</h2>
          <div className="post-content">{selectedPost.content}</div>
          <button className="btn" onClick={handleClosePost}>Back to Blog</button>
        </div>
      )}
    </div>
  );
}