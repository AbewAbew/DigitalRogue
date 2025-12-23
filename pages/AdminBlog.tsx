import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { Layout, Image as ImageIcon, Save, ArrowLeft, Wand2, Trash2, FileText, Plus, Bold, Italic, Link as LinkIcon, List, Quote } from 'lucide-react';
import { Post } from '../types';
import { motion } from 'framer-motion';
import Toast from '../components/Toast';

const AdminBlog = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [excerpt, setExcerpt] = useState('');
    const [slug, setSlug] = useState('');
    const [author, setAuthor] = useState('Admin');
    const [publishedAt, setPublishedAt] = useState<string>(new Date().toISOString().split('T')[0]);
    const [image, setImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({
        show: false,
        message: '',
        type: 'success'
    });
    const [posts, setPosts] = useState<Post[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        const { data, error } = await supabase
            .from('posts')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching posts:', error);
            setToast({ show: true, message: 'Failed to load posts', type: 'error' });
        } else {
            setPosts(data || []);
        }
    };

    const handleDeletePost = async (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (window.confirm('Are you sure you want to delete this post?')) {
            const { error } = await supabase
                .from('posts')
                .delete()
                .eq('id', id);

            if (error) {
                setToast({ show: true, message: 'Error deleting post: ' + error.message, type: 'error' });
            } else {
                setToast({ show: true, message: 'Post deleted successfully', type: 'success' });
                fetchPosts();
            }
        }
    };


    const resetForm = () => {
        setTitle('');
        setContent('');
        setExcerpt('');
        setSlug('');
        setImage(null);
        setImagePreview(null);
        setAuthor('Admin');
        setPublishedAt(new Date().toISOString().split('T')[0]);
    };

    const insertFormat = (format: string) => {
        const textarea = document.querySelector('textarea') as HTMLTextAreaElement;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const text = textarea.value;
        const before = text.substring(0, start);
        const selection = text.substring(start, end);
        const after = text.substring(end);

        let newText = '';
        let newCursorPos = 0;

        switch (format) {
            case 'bold':
                newText = `${before}**${selection || 'text'}**${after}`;
                newCursorPos = end + 4; // length of ****
                break;
            case 'italic':
                newText = `${before}*${selection || 'text'}*${after}`;
                newCursorPos = end + 2; // length of **
                break;
            case 'link':
                newText = `${before}[${selection || 'text'}](url)${after}`;
                newCursorPos = end + 3; // length of []()
                break;
            case 'list':
                newText = `${before}\n- ${selection || 'text'}${after}`;
                newCursorPos = end + 3; // length of \n- 
                break;
            case 'quote':
                newText = `${before}\n> ${selection || 'text'}${after}`;
                newCursorPos = end + 3; // length of \n> 
                break;
        }

        setContent(newText);
        // Defer focus reset to next tick
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(newText.length, newText.length);
        }, 0);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const generateSlug = () => {
        const generatedSlug = title
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-');
        setSlug(generatedSlug);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            let imageUrl = '';

            if (image) {
                const fileExt = image.name.split('.').pop();
                const fileName = `${Math.random()}.${fileExt}`;
                const filePath = `${fileName}`;

                const { error: uploadError } = await supabase.storage
                    .from('blog-images')
                    .upload(filePath, image);

                if (uploadError) throw uploadError;

                const { data } = supabase.storage
                    .from('blog-images')
                    .getPublicUrl(filePath);

                imageUrl = data.publicUrl;
            }

            const { error } = await supabase
                .from('posts')
                .insert([{
                    title,
                    content,
                    excerpt,
                    slug,
                    image_url: imageUrl,
                    author,
                    published_at: publishedAt ? new Date(publishedAt).toISOString() : null
                }]);

            if (error) throw error;

            if (error) throw error;

            setToast({ show: true, message: 'Post published successfully!', type: 'success' });

            // Navigate after a short delay to show the success message
            setTimeout(() => {
                navigate('/insights');
            }, 1000);
            fetchPosts(); // Refresh list
            resetForm();
        } catch (error: any) {
            setToast({ show: true, message: 'Error creating post: ' + error.message, type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0f172a] text-white">
            <div className="flex h-screen overflow-hidden">
                {/* Sidebar */}
                <div className="w-64 bg-[#1e293b] border-r border-slate-700 hidden md:flex flex-col">
                    <div className="p-6 border-b border-slate-700">
                        <div className="flex items-center gap-2 font-bold text-xl text-blue-400">
                            <Layout size={24} />
                            <span>CMS Admin</span>
                        </div>
                    </div>
                    <nav className="flex-1 p-4">
                        <div className="space-y-1">
                            <button onClick={() => navigate('/insights')} className="flex items-center gap-3 w-full px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
                                <ArrowLeft size={18} />
                                Back to Site
                            </button>
                            <button onClick={resetForm} className="flex items-center gap-3 w-full px-4 py-3 bg-blue-600/10 text-blue-400 rounded-lg hover:bg-blue-600/20 transition-colors">
                                <Plus size={18} />
                                New Post
                            </button>
                        </div>

                        <div className="mt-8">
                            <h3 className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                                Recent Posts
                            </h3>
                            <div className="space-y-1">
                                {posts.map((post) => (
                                    <div key={post.id} className="group flex items-center justify-between w-full px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors cursor-pointer">
                                        <div className="flex items-center gap-3 overflow-hidden">
                                            <FileText size={16} className="shrink-0" />
                                            <span className="truncate text-sm">{post.title}</span>
                                        </div>
                                        <button
                                            onClick={(e) => handleDeletePost(post.id, e)}
                                            className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/20 text-red-400 rounded transition-all"
                                            title="Delete Post"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                ))}
                                {posts.length === 0 && (
                                    <div className="px-4 py-3 text-sm text-slate-600 italic">
                                        No posts yet
                                    </div>
                                )}
                            </div>
                        </div>
                    </nav>
                </div>

                {/* Main Content */}
                <div className="flex-1 overflow-y-auto">
                    <div className="max-w-5xl mx-auto p-8">
                        <header className="flex justify-between items-center mb-8">
                            <div>
                                <h1 className="text-3xl font-bold text-white mb-2">Create New Post</h1>
                                <p className="text-slate-400">Draft your article and publish to the world.</p>
                            </div>
                            <button
                                onClick={handleSubmit}
                                disabled={loading}
                                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg shadow-blue-900/20"
                            >
                                {loading ? 'Publishing...' : (
                                    <>
                                        <Save size={18} /> Publish Post
                                    </>
                                )}
                            </button>
                        </header>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Editor Area */}
                            <div className="lg:col-span-2 space-y-6">
                                <div className="bg-[#1e293b] rounded-2xl p-6 border border-slate-700 shadow-xl">
                                    <input
                                        type="text"
                                        placeholder="Enter post title..."
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        className="w-full bg-transparent text-4xl font-bold text-white placeholder-slate-600 border-none focus:ring-0 px-0 mb-6"
                                        required
                                    />
                                    <div className="flex items-center gap-2 mb-4 p-2 bg-slate-900/50 rounded-lg border border-slate-700">
                                        <button onClick={() => insertFormat('bold')} className="p-2 hover:bg-slate-700 rounded text-slate-400 hover:text-white" title="Bold"><Bold size={18} /></button>
                                        <button onClick={() => insertFormat('italic')} className="p-2 hover:bg-slate-700 rounded text-slate-400 hover:text-white" title="Italic"><Italic size={18} /></button>
                                        <button onClick={() => insertFormat('link')} className="p-2 hover:bg-slate-700 rounded text-slate-400 hover:text-white" title="Link"><LinkIcon size={18} /></button>
                                        <button onClick={() => insertFormat('list')} className="p-2 hover:bg-slate-700 rounded text-slate-400 hover:text-white" title="List"><List size={18} /></button>
                                        <button onClick={() => insertFormat('quote')} className="p-2 hover:bg-slate-700 rounded text-slate-400 hover:text-white" title="Quote"><Quote size={18} /></button>
                                    </div>
                                    <textarea
                                        placeholder="Write your story..."
                                        value={content}
                                        onChange={(e) => setContent(e.target.value)}
                                        className="w-full h-[60vh] bg-transparent text-lg text-slate-300 placeholder-slate-600 border-none focus:ring-0 px-0 resize-none font-serif leading-relaxed"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Settings Sidebar */}
                            <div className="space-y-6">
                                {/* Publishing Settings */}
                                <div className="bg-[#1e293b] rounded-2xl p-6 border border-slate-700 shadow-xl">
                                    <h3 className="font-bold text-slate-200 mb-4 flex items-center gap-2">
                                        Publishing Details
                                    </h3>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-400 mb-2">Slug</label>
                                            <div className="flex gap-2">
                                                <input
                                                    type="text"
                                                    value={slug}
                                                    onChange={(e) => setSlug(e.target.value)}
                                                    className="flex-1 bg-[#0f172a] border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                                                    placeholder="post-url-slug"
                                                    required
                                                />
                                                <button
                                                    onClick={generateSlug}
                                                    className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-300 transition-colors"
                                                    title="Generate from Title"
                                                    type="button"
                                                >
                                                    <Wand2 size={16} />
                                                </button>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-400 mb-2">Excerpt</label>
                                            <textarea
                                                value={excerpt}
                                                onChange={(e) => setExcerpt(e.target.value)}
                                                className="w-full bg-[#0f172a] border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 h-24 resize-none"
                                                placeholder="A short summary..."
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-400 mb-2">Published By</label>
                                            <input
                                                type="text"
                                                value={author}
                                                onChange={(e) => setAuthor(e.target.value)}
                                                className="w-full bg-[#0f172a] border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-400 mb-2">Published Date</label>
                                            <input
                                                type="date"
                                                value={publishedAt}
                                                onChange={(e) => setPublishedAt(e.target.value)}
                                                className="w-full bg-[#0f172a] border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Feature Image */}
                                <div className="bg-[#1e293b] rounded-2xl p-6 border border-slate-700 shadow-xl">
                                    <h3 className="font-bold text-slate-200 mb-4 flex items-center gap-2">
                                        <ImageIcon size={18} /> Feature Image
                                    </h3>

                                    <div className="relative group">
                                        <div className={`
                                            w-full aspect-video rounded-lg border-2 border-dashed border-slate-700 
                                            flex flex-col items-center justify-center cursor-pointer transition-colors
                                            ${imagePreview ? 'bg-[#0f172a] border-blue-500/50' : 'hover:bg-slate-800 hover:border-slate-600'}
                                        `}>
                                            {imagePreview ? (
                                                <div className="relative w-full h-full">
                                                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover rounded-lg" />
                                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg pointer-events-none">
                                                        <span className="text-white text-sm font-bold">Change Image</span>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="text-center pointer-events-none">
                                                    <ImageIcon className="mx-auto text-slate-500 mb-2" size={32} />
                                                    <span className="text-sm text-slate-400">Click to upload</span>
                                                </div>
                                            )}
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageChange}
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Toast
                message={toast.message}
                type={toast.type}
                isVisible={toast.show}
                onClose={() => setToast({ ...toast, show: false })}
            />
        </div >
    );
};

export default AdminBlog;
