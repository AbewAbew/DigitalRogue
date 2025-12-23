
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, FileText, ArrowUpRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Post } from '../types';

const Insights: React.FC = () => {
    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        const fetchPosts = async () => {
            const { data, error } = await supabase
                .from('posts')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching posts:', error);
            } else {
                setPosts(data || []);
            }
        };

        fetchPosts();
    }, []);

    const featuredPost = posts[0];
    const otherPosts = posts.slice(1);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen pt-32 pb-20 px-6"
        >
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">Insights & Updates</h1>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Explore our latest undertakings, publications, and resources. Stay informed about the state of digital civic space in Ethiopia.
                    </p>
                </div>

                {/* Featured Article */}
                {featuredPost && (
                    <div className="glass-panel p-8 rounded-3xl border border-white/10 mb-16 flex flex-col md:flex-row gap-8 items-center">
                        <div className="w-full md:w-1/2 h-64 bg-blue-900/20 rounded-2xl flex items-center justify-center overflow-hidden relative">
                            {featuredPost.image_url ? (
                                <img src={featuredPost.image_url} alt={featuredPost.title} className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-blue-500 font-display font-bold text-xl">FEATURED IMAGE</span>
                            )}
                        </div>
                        <div className="w-full md:w-1/2">
                            <div className="flex items-center gap-2 text-blue-400 text-xs font-bold tracking-widest uppercase mb-4">
                                <Calendar size={14} /> <span>{new Date(featuredPost.created_at).toLocaleDateString()}</span>
                            </div>
                            <h2 className="font-display text-3xl font-bold text-white mb-4">{featuredPost.title}</h2>
                            <p className="text-slate-300 leading-relaxed mb-6">
                                {featuredPost.excerpt || featuredPost.content.substring(0, 150) + '...'}
                            </p>
                            <Link to={`/insights/${featuredPost.slug}`} className="flex items-center gap-2 text-white font-bold hover:text-blue-400 transition-colors">
                                Read Full Story <ArrowUpRight size={18} />
                            </Link>
                        </div>
                    </div>
                )}

                {/* Resources Grid / Other Posts */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    {otherPosts.map((post) => (
                        <div key={post.id} className="glass-panel p-6 rounded-2xl border border-white/5 hover:bg-white/5 transition-colors">
                            <div className="mb-4 h-40 bg-gray-800 rounded-lg overflow-hidden">
                                {post.image_url ? (
                                    <img src={post.image_url} alt={post.title} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="flex items-center justify-center h-full">
                                        <FileText className="text-slate-500" size={24} />
                                    </div>
                                )}
                            </div>
                            <h3 className="font-display text-lg font-bold text-white mb-2">{post.title}</h3>
                            <div className="text-xs text-blue-400 mb-2">{new Date(post.created_at).toLocaleDateString()}</div>
                            <p className="text-sm text-slate-400 mb-4">{post.excerpt || post.content.substring(0, 80) + '...'}</p>
                            <Link to={`/insights/${post.slug}`} className="text-xs font-bold text-blue-400 uppercase tracking-widest hover:text-white transition-colors">Read More</Link>
                        </div>
                    ))}

                    {/* Fallback Static Items if no posts or just to fill grid */}
                    {posts.length === 0 && (
                        <div className="col-span-3 text-center text-gray-500 py-10">
                            No blog posts found. Check Supabase connection or add a post via /admin/blog.
                        </div>
                    )}
                </div>

                {/* Newsletter Subscribe */}
                <div className="glass-panel p-12 rounded-3xl border border-white/10 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-blue-600/5"></div>
                    <div className="relative z-10 max-w-xl mx-auto">
                        <Mail className="w-12 h-12 text-white mx-auto mb-6" />
                        <h2 className="font-display text-3xl font-bold text-white mb-4">Subscribe to our Newsletter</h2>
                        <p className="text-slate-300 mb-8">Get the latest news, events, and resources delivered directly to your inbox.</p>
                        <form className="flex flex-col md:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="Enter your email" className="flex-1 bg-black/30 border border-white/20 rounded-lg px-6 py-3 text-white focus:outline-none focus:border-blue-500" />
                            <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3 rounded-lg transition-colors">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Insights;
