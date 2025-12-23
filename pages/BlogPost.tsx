import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowLeft } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Post } from '../types';

const BlogPost: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            if (!slug) return;

            const { data, error } = await supabase
                .from('posts')
                .select('*')
                .eq('slug', slug)
                .single();

            if (error) {
                console.error('Error fetching post:', error);
            } else {
                setPost(data);
            }
            setLoading(false);
        };

        fetchPost();
    }, [slug]);

    if (loading) {
        return (
            <div className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center text-white">
                Loading...
            </div>
        );
    }

    if (!post) {
        return (
            <div className="min-h-screen pt-32 pb-20 px-6 flex flex-col items-center justify-center text-white">
                <h1 className="text-2xl mb-4">Post not found</h1>
                <div className="bg-red-900/20 p-4 rounded mb-4 text-left max-w-lg">
                    <p className="text-red-400 font-mono text-sm">Debug Info:</p>
                    <p className="font-mono text-xs text-slate-300">Slug requested: "{slug}"</p>
                </div>
                <Link to="/insights" className="text-blue-400 hover:text-white">Back to Insights</Link>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen pt-32 pb-20 px-6"
        >
            <article className="max-w-4xl mx-auto">
                <Link to="/insights" className="inline-flex items-center gap-2 text-blue-400 hover:text-white mb-8 transition-colors">
                    <ArrowLeft size={20} /> Back to Insights
                </Link>

                <header className="mb-12">
                    <div className="flex items-center gap-2 text-blue-400 text-sm font-bold tracking-widest uppercase mb-6">
                        <Calendar size={16} />
                        <span>
                            {post.published_at ? new Date(post.published_at).toLocaleDateString() : new Date(post.created_at).toLocaleDateString()}
                        </span>
                        {post.author && (
                            <>
                                <span className="mx-2">•</span>
                                <span>{post.author}</span>
                            </>
                        )}
                    </div>
                    <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
                        {post.title}
                    </h1>
                    {post.image_url && (
                        <div className="w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden mb-12">
                            <img src={post.image_url} alt={post.title} className="w-full h-full object-cover" />
                        </div>
                    )}
                </header>

                <div className="prose prose-invert prose-lg max-w-none">
                    {/* Simple whitespace handling for now. For rich text, need a parser */}
                    {post.content.split('\n').map((paragraph, idx) => (
                        paragraph ? <p key={idx} className="mb-6 text-slate-300 leading-relaxed">{paragraph}</p> : <br key={idx} />
                    ))}
                </div>
            </article>
        </motion.div>
    );
};

export default BlogPost;
