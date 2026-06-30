import React, { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, getDocs, query, orderBy, doc, updateDoc, increment } from 'firebase/firestore';
import { INITIAL_BLOGS, BlogPost } from '../data';
import { Sparkles, Search, Calendar, User, Eye, BookOpen, X, ArrowLeft } from 'lucide-react';

export default function Blog() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const categories = ['All', 'SEO', 'Marketing', 'Social Media', 'Business Tips', 'Google Updates'];

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const blogsCol = collection(db, 'blogs');
        const q = query(blogsCol, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        
        if (querySnapshot.empty) {
          // Fallback to static seed blogs
          setBlogs(INITIAL_BLOGS);
        } else {
          const list: BlogPost[] = [];
          querySnapshot.forEach((doc) => {
            const data = doc.data();
            list.push({
              id: doc.id,
              title: data.title,
              excerpt: data.excerpt,
              content: data.content,
              category: data.category,
              author: data.author,
              image: data.image,
              readTime: data.readTime,
              date: data.date,
              views: data.views || 0,
            });
          });
          setBlogs(list);
        }
      } catch (err) {
        console.warn("Firestore fetch error, loading static blog backup:", err);
        setBlogs(INITIAL_BLOGS);
      } finally {
        setLoading(false);
      }
    }
    fetchBlogs();
  }, []);

  const handleReadPost = async (post: BlogPost) => {
    setActivePost(post);
    // Increment view counter locally
    setBlogs(prev => prev.map(p => p.id === post.id ? { ...p, views: p.views + 1 } : p));
    
    // Increment in Firestore if it is an active doc
    try {
      const postRef = doc(db, 'blogs', post.id);
      await updateDoc(postRef, {
        views: increment(1)
      });
    } catch (err) {
      // Ignore if local document
    }
  };

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          blog.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-[#0B0B0B] py-24 px-4 relative overflow-hidden">
      
      {/* Glow Lights */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-[#D4AF37]/3 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#D4AF37]/1 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Render Active Article Reading Pane */}
        {activePost ? (
          <div className="max-w-3xl mx-auto space-y-8" id="blog-reading-pane">
            
            {/* Back Button */}
            <button
              onClick={() => setActivePost(null)}
              className="inline-flex items-center space-x-2 text-[10px] font-mono text-[#D4AF37] tracking-widest uppercase group hover:-translate-x-1 transition-transform cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Insights</span>
            </button>

            {/* Title & Stats */}
            <div className="space-y-4">
              <span className="text-[9px] font-mono text-[#D4AF37] uppercase tracking-widest bg-[#D4AF37]/10 px-2.5 py-1 rounded-none border border-[#D4AF37]/20 w-fit block">
                {activePost.category}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extralight text-white tracking-tight leading-[1.1]">
                {activePost.title}
              </h1>
              
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono text-gray-400 border-b border-white/10 pb-6 pt-2">
                <div className="flex items-center space-x-1.5">
                  <User className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>By {activePost.author}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{activePost.date}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{activePost.readTime}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Eye className="w-3.5 h-3.5" />
                  <span>{activePost.views} Views</span>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="aspect-video w-full rounded-none overflow-hidden border border-white/5 bg-neutral-900">
              <img 
                src={activePost.image} 
                alt={activePost.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Body Text */}
            <div className="prose prose-invert prose-gold max-w-none text-gray-300 font-sans text-sm sm:text-base leading-relaxed space-y-6">
              {activePost.content.split('\n\n').map((para, pIdx) => {
                if (para.trim().startsWith('###')) {
                  return (
                    <h3 key={pIdx} className="font-serif font-light text-xl sm:text-2xl text-white pt-4 tracking-tight">
                      {para.replace('###', '').trim()}
                    </h3>
                  );
                }
                if (para.trim().startsWith('-')) {
                  return (
                    <ul key={pIdx} className="list-disc pl-5 space-y-2">
                      {para.split('\n').map((li, lIdx) => (
                        <li key={lIdx} className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                          {li.replace('-', '').trim()}
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={pIdx} className="font-sans text-gray-300">
                    {para.trim()}
                  </p>
                );
              })}
            </div>

            {/* Bottom Back Button */}
            <div className="border-t border-white/10 pt-8 flex justify-center">
              <button
                onClick={() => setActivePost(null)}
                className="px-6 py-3 rounded-none border border-white/10 text-white font-sans text-xs tracking-widest uppercase hover:border-[#D4AF37] hover:bg-white/5 transition-colors cursor-pointer"
              >
                Return to Blog Feed
              </button>
            </div>

          </div>
        ) : (
          <div className="space-y-12">
            
            {/* Standard Grid Feed Header */}
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 border border-white/10 bg-black/40 mb-6">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="text-[9px] font-mono tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
                  BLACKSTONE INTEL INSIGHTS
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extralight text-white mb-4 tracking-tight">
                Corporate Marketing <span className="italic font-light text-[#D4AF37]">Intelligence</span>
              </h2>
              <p className="text-gray-400 font-sans text-sm sm:text-base leading-relaxed">
                Stay updated on Google core algorithm updates, high-ROAS creative testing models, and visual design systems to command higher brand premiums.
              </p>
            </div>

            {/* Filter and Search Bar */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-[#121212]/30 border border-white/5 p-4 rounded-none">
              
              {/* Category Toggles */}
              <div className="md:col-span-8 flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 rounded-none text-[10px] font-mono tracking-widest uppercase transition-colors duration-200 cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#D4AF37] text-black font-bold'
                        : 'bg-black/50 hover:bg-[#1E1E1E] text-gray-400 hover:text-white border border-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search Field */}
              <div className="md:col-span-4 relative">
                <input
                  type="text"
                  placeholder="Search marketing articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded-none py-2.5 pl-10 pr-4 text-xs font-sans text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
              </div>

            </div>

            {/* Blog Grid */}
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-3">
                <div className="w-10 h-10 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
                <span className="text-xs font-mono text-gray-500">Querying Blackstone database...</span>
              </div>
            ) : filteredBlogs.length === 0 ? (
              <div className="text-center py-16 border border-dashed border-white/10 rounded-none p-8">
                <span className="text-gray-500 font-mono text-sm block mb-2">NO RECORDS FOUND</span>
                <p className="text-gray-400 text-xs">Try adjusting your keyword query or selected filter.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredBlogs.map((blog) => (
                  <div
                    key={blog.id}
                    id={`blog-card-${blog.id}`}
                    onClick={() => handleReadPost(blog)}
                    className="bg-[#121212]/40 border border-white/5 rounded-none overflow-hidden hover:border-[#D4AF37]/30 transition-all duration-300 group cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      {/* Image */}
                      <div className="aspect-video w-full bg-neutral-900 overflow-hidden relative border-b border-white/5">
                        <img 
                          src={blog.image} 
                          alt={blog.title} 
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-all duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-4 left-4 bg-[#0B0B0B]/90 backdrop-blur-md border border-[#D4AF37]/20 text-[9px] font-mono text-[#D4AF37] px-2 py-0.5 tracking-wider rounded-none">
                          {blog.category}
                        </span>
                      </div>

                      {/* Info */}
                      <div className="p-6 space-y-3">
                        <div className="flex items-center space-x-2 text-[10px] font-mono text-gray-500">
                          <span>{blog.date}</span>
                          <span>•</span>
                          <span>{blog.readTime}</span>
                        </div>
                        
                        <h3 className="font-serif font-light text-lg text-white group-hover:text-[#D4AF37] transition-colors line-clamp-2 leading-snug">
                          {blog.title}
                        </h3>
                        
                        <p className="text-gray-400 text-xs sm:text-sm font-sans leading-relaxed line-clamp-3">
                          {blog.excerpt}
                        </p>
                      </div>
                    </div>

                    {/* Bottom strip */}
                    <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-white/5 text-[10px] font-mono text-[#D4AF37]">
                      <span>READ ARTICLE</span>
                      <BookOpen className="w-4 h-4" />
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
