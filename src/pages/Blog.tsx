import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, ArrowRight, User, Calendar, Tag, ChevronRight } from 'lucide-react';
import { BLOG_POSTS } from '../lib/constants';
import { GlassCard } from '../components/ui/GlassCard';
import { cn } from '../lib/utils';

import { Link } from 'react-router-dom';

export default function Blog() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Hair Care', 'Bridal', 'Trends', 'Events', 'Tips'];

  const filteredPosts = BLOG_POSTS.filter(p => 
    (activeCategory === 'All' || p.category === activeCategory) &&
    (p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="pt-32 space-y-32 pb-32">
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end border-b border-white/10 pb-20">
           <div className="space-y-6 text-left">
              <span className="text-ash-gray font-modern tracking-[0.4em] uppercase text-[10px]">Aesthetic Insights</span>
              <h1 className="text-5xl md:text-7xl font-display italic text-white text-glow">The Salon <br />Journal</h1>
              <p className="text-ash-gray max-w-sm font-light leading-relaxed">
                Expert chronicles on styling, bridal preparation, and the science of healthy hair.
              </p>
           </div>
           
           <div className="flex flex-col md:flex-row gap-6 w-full lg:max-w-md">
              <div className="relative flex-grow">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ash-gray" size={18} />
                 <input 
                   type="text" 
                   placeholder="Search articles..."
                   className="w-full glass-dark border border-white/10 rounded-full py-4 pl-12 pr-6 text-sm focus:outline-none focus:border-white/30"
                   value={search}
                   onChange={(e) => setSearch(e.target.value)}
                 />
              </div>
           </div>
        </div>
      </section>

      {/* Categories & Main Layout */}
      <section className="max-w-7xl mx-auto px-6">
         <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Sidebar */}
            <aside className="lg:w-64 space-y-12 order-2 lg:order-1">
               <div className="space-y-8">
                  <h4 className="text-[10px] font-modern uppercase tracking-[0.3em] text-white">Categories</h4>
                  <ul className="space-y-4">
                     {categories.map(cat => (
                        <li key={cat}>
                           <button 
                             onClick={() => setActiveCategory(cat)}
                             className={cn(
                               "text-sm font-light flex items-center justify-between w-full group transition-all",
                               activeCategory === cat ? "text-white" : "text-ash-gray hover:text-white"
                             )}
                           >
                              {cat}
                              <ChevronRight size={12} className={cn("transition-all", activeCategory === cat ? "opacity-100" : "opacity-0 group-hover:opacity-40")} />
                           </button>
                        </li>
                     ))}
                  </ul>
               </div>

               <div className="glass p-8 rounded-3xl space-y-6">
                  <h4 className="text-[10px] font-modern uppercase tracking-[0.3em] text-white">Newsletter</h4>
                  <p className="text-ash-gray text-[11px] leading-relaxed">Get our seasonal style guide and exclusive Tracy offers.</p>
                  <input 
                    type="email" 
                    placeholder="Email address"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none"
                  />
                  <button className="w-full bg-white text-smoky-black py-3 rounded-xl text-[10px] font-modern uppercase tracking-widest">
                    Subscribe
                  </button>
               </div>
            </aside>

            {/* Post Grid */}
            <div className="flex-grow order-1 lg:order-2">
               {filteredPosts.length > 0 ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   {filteredPosts.map((post, idx) => (
                      <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <GlassCard className="h-full group">
                           <div className="relative h-64 overflow-hidden">
                              <img 
                                src={post.image} 
                                alt={post.title} 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full text-[9px] font-modern uppercase tracking-widest">
                                 {post.category}
                              </div>
                           </div>
                           <div className="p-8 space-y-6">
                              <div className="flex items-center gap-4 text-ash-gray text-[10px] font-modern uppercase tracking-widest">
                                 <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                                 <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                              </div>
                              <h3 className="text-xl md:text-2xl font-display italic group-hover:text-glow transition-all">{post.title}</h3>
                              <p className="text-ash-gray text-sm font-light line-clamp-3 leading-relaxed">{post.excerpt}</p>
                              <Link to="#" className="inline-flex items-center gap-2 text-white text-[10px] font-modern uppercase tracking-widest group-hover:gap-4 transition-all pb-1 border-b border-white/10 hover:border-white">
                                 Read Article <ArrowRight size={14} />
                              </Link>
                           </div>
                        </GlassCard>
                      </motion.div>
                   ))}
                 </div>
               ) : (
                 <div className="h-96 glass rounded-[3rem] flex flex-col items-center justify-center text-center p-12 space-y-4">
                    <Search size={48} className="text-ash-gray opacity-20" />
                    <h3 className="text-xl font-display italic">No Chronicles Found</h3>
                    <p className="text-ash-gray text-sm font-light">We haven't published an article matching that search yet. Try a different topic.</p>
                    <button onClick={() => {setSearch(''); setActiveCategory('All')}} className="text-white text-[9px] font-modern uppercase tracking-widest underline underline-offset-8">Show All Articles</button>
                 </div>
               )}
            </div>
         </div>
      </section>

      {/* Featured Big Article */}
      <section className="max-w-7xl mx-auto px-6">
         <div className="relative h-[600px] rounded-[4rem] overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1484342878342-14169ec7e3af?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Featured" 
              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-smoky-black via-smoky-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-12 md:p-24 space-y-8">
               <div className="space-y-4 max-w-2xl">
                  <span className="text-white/50 font-modern tracking-[0.4em] uppercase text-[10px]">Season Choice</span>
                  <h2 className="text-4xl md:text-6xl font-display italic text-white text-glow">The Ultimate Bridal Prep Timeline</h2>
                  <p className="text-ash-gray font-light text-lg">Every step you need to take from skin prep to the final trial for your perfect wedding day look.</p>
               </div>
               <button className="bg-white text-smoky-black px-12 py-5 rounded-full font-modern uppercase tracking-widest text-xs hover:bg-soft-silver transition-all duration-300">
                  Read Full Guide
               </button>
            </div>
         </div>
      </section>
    </div>
  );
}
