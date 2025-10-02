// src/pages/BlogPage.js
import { Link } from 'react-router-dom';

const BlogPage = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of Customer Support: AI Voice Agents",
      date: "May 15, 2023",
      readTime: "5 min read",
      excerpt: "Explore how AI voice agents are transforming customer support and what the future holds for this technology.",
      image: "https://picsum.photos/seed/blog1/600/400.jpg"
    },
    {
      id: 2,
      title: "Building Effective Voice Agents: Best Practices",
      date: "April 28, 2023",
      readTime: "8 min read",
      excerpt: "Learn the best practices for creating AI voice agents that provide exceptional customer experiences.",
      image: "https://picsum.photos/seed/blog2/600/400.jpg"
    },
    {
      id: 3,
      title: "Integrating Voice Agents with Your CRM",
      date: "April 10, 2023",
      readTime: "6 min read",
      excerpt: "Discover how to seamlessly integrate AI voice agents with your existing CRM system for a unified customer view.",
      image: "https://picsum.photos/seed/blog3/600/400.jpg"
    },
    {
      id: 4,
      title: "Measuring ROI of AI Voice Agents",
      date: "March 25, 2023",
      readTime: "7 min read",
      excerpt: "Learn how to calculate and demonstrate the return on investment for implementing AI voice agents in your business.",
      image: "https://picsum.photos/seed/blog4/600/400.jpg"
    },
    {
      id: 5,
      title: "Voice Technology Trends to Watch in 2023",
      date: "March 12, 2023",
      readTime: "9 min read",
      excerpt: "Stay ahead of the curve with our roundup of the most important voice technology trends this year.",
      image: "https://picsum.photos/seed/blog5/600/400.jpg"
    },
    {
      id: 6,
      title: "Case Study: How Company X Reduced Support Costs by 40%",
      date: "February 28, 2023",
      readTime: "10 min read",
      excerpt: "A deep dive into how one company transformed their customer support operations with AI voice agents.",
      image: "https://picsum.photos/seed/blog6/600/400.jpg"
    }
  ];

  return (
    <>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">The Callrolin <span className="gradient-text">Blog</span></h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Insights, tutorials, and industry news about AI voice agents and customer experience</p>
          </div>
          
          {/* Blog Listing */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map(post => (
              <div key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden card-hover">
                <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <span>{post.date}</span>
                    <span className="mx-2">•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{post.title}</h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <Link to={`/blog/${post.id}`} className="text-blue-900 font-medium hover:text-blue-800 flex items-center">
                    Read more <i className="fas fa-arrow-right ml-2"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          {/* Pagination */}
          <div className="mt-12 flex justify-center">
            <nav className="flex items-center space-x-2">
              <a href="#" className="px-3 py-1 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200">
                <i className="fas fa-chevron-left"></i>
              </a>
              <a href="#" className="px-3 py-1 rounded-md bg-blue-900 text-white">1</a>
              <a href="#" className="px-3 py-1 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200">2</a>
              <a href="#" className="px-3 py-1 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200">3</a>
              <span className="px-2 text-gray-500">...</span>
              <a href="#" className="px-3 py-1 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200">8</a>
              <a href="#" className="px-3 py-1 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200">
                <i className="fas fa-chevron-right"></i>
              </a>
            </nav>
          </div>
          
          {/* Newsletter Signup */}
          <div className="mt-16 bg-gradient-to-r from-blue-900 to-sky-500 rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Stay Updated</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">Subscribe to our newsletter for the latest insights on AI voice agents and customer experience</p>
            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
              <input type="email" placeholder="Your email address" className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white" />
              <button type="submit" className="px-6 py-3 bg-white text-blue-900 font-medium rounded-lg hover:bg-gray-100 transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogPage;