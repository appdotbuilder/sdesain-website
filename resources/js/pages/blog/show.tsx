import React from 'react';
import { Head, Link } from '@inertiajs/react';

interface Props {
    post: {
        id: number;
        title: string;
        slug: string;
        content: string;
        excerpt: string | null;
        featured_image: string | null;
        published_at: string;
    };
    relatedPosts: Array<{
        id: number;
        title: string;
        slug: string;
        excerpt: string | null;
        published_at: string;
    }>;
    [key: string]: unknown;
}

export default function BlogShow({ post, relatedPosts }: Props) {
    const whatsappNumber = "083845513702";
    const shareMessage = `Saya baru membaca artikel "${post.title}" di blog S-Desain. Artikel yang sangat menarik!`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(shareMessage)}`;

    return (
        <>
            <Head title={`${post.title} - Blog S-Desain`} />
            
            {/* Navigation */}
            <nav className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link href={route('home')} className="text-2xl font-bold text-cyan-600">
                            🎯 S-Desain
                        </Link>
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-4">
                                <Link href={route('home')} className="text-gray-900 hover:text-cyan-600 px-3 py-2 rounded-md text-sm font-medium">
                                    Beranda
                                </Link>
                                <Link href={route('products')} className="text-gray-900 hover:text-cyan-600 px-3 py-2 rounded-md text-sm font-medium">
                                    Produk
                                </Link>
                                <Link href={route('gallery')} className="text-gray-900 hover:text-cyan-600 px-3 py-2 rounded-md text-sm font-medium">
                                    Galeri
                                </Link>
                                <Link href={route('testimonials')} className="text-gray-900 hover:text-cyan-600 px-3 py-2 rounded-md text-sm font-medium">
                                    Testimoni
                                </Link>
                                <Link href={route('blog.index')} className="text-cyan-600 px-3 py-2 rounded-md text-sm font-medium font-semibold">
                                    Blog
                                </Link>
                                <Link href={route('faq')} className="text-gray-900 hover:text-cyan-600 px-3 py-2 rounded-md text-sm font-medium">
                                    FAQ
                                </Link>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200"
                            >
                                📱 WhatsApp
                            </a>
                            <Link
                                href={route('order.create')}
                                className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200"
                            >
                                🛒 Pesan Sekarang
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="min-h-screen bg-gray-50">
                {/* Article Header */}
                <section className="bg-white py-12">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Breadcrumb */}
                        <nav className="mb-8">
                            <ol className="flex items-center space-x-2 text-sm text-gray-500">
                                <li><Link href={route('home')} className="hover:text-cyan-600">Beranda</Link></li>
                                <li>→</li>
                                <li><Link href={route('blog.index')} className="hover:text-cyan-600">Blog</Link></li>
                                <li>→</li>
                                <li className="text-gray-900 font-medium">{post.title}</li>
                            </ol>
                        </nav>

                        {/* Article Meta */}
                        <div className="mb-8">
                            <div className="flex items-center space-x-4 text-sm text-gray-500 mb-6">
                                <span className="bg-cyan-100 text-cyan-600 px-3 py-1 rounded-full font-medium">
                                    📝 Artikel
                                </span>
                                <span>
                                    {new Date(post.published_at).toLocaleDateString('id-ID', {
                                        weekday: 'long',
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </span>
                            </div>

                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                                {post.title}
                            </h1>

                            {post.excerpt && (
                                <p className="text-xl text-gray-600 leading-relaxed">
                                    {post.excerpt}
                                </p>
                            )}
                        </div>

                        {/* Featured Image */}
                        {post.featured_image && (
                            <div className="mb-8">
                                <img
                                    src={`/storage/${post.featured_image}`}
                                    alt={post.title}
                                    className="w-full h-64 md:h-96 object-cover rounded-lg shadow-md"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = 'none';
                                    }}
                                />
                            </div>
                        )}
                    </div>
                </section>

                {/* Article Content */}
                <section className="py-12">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="bg-white rounded-lg shadow-sm p-8">
                            <div 
                                className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-headings:font-semibold prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-cyan-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 prose-ul:text-gray-700 prose-ol:text-gray-700"
                                dangerouslySetInnerHTML={{ __html: post.content }}
                            />

                            {/* Share Section */}
                            <div className="mt-12 pt-8 border-t border-gray-200">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">💬 Bagikan Artikel Ini</h3>
                                <div className="flex flex-wrap gap-4">
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
                                    >
                                        <span>📱</span>
                                        <span>Share via WhatsApp</span>
                                    </a>
                                    
                                    <Link
                                        href={route('order.create')}
                                        className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
                                    >
                                        <span>🛒</span>
                                        <span>Pesan Sekarang</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Related Posts */}
                {relatedPosts && relatedPosts.length > 0 && (
                    <section className="py-12 bg-white">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
                                📚 Artikel Terkait
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {relatedPosts.map((relatedPost) => (
                                    <article key={relatedPost.id} className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow duration-300">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                                            <Link href={route('blog.show', relatedPost.slug)} className="hover:text-cyan-600 transition-colors">
                                                {relatedPost.title}
                                            </Link>
                                        </h3>
                                        
                                        {relatedPost.excerpt && (
                                            <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                                {relatedPost.excerpt}
                                            </p>
                                        )}
                                        
                                        <div className="flex justify-between items-center">
                                            <Link
                                                href={route('blog.show', relatedPost.slug)}
                                                className="text-cyan-600 hover:text-cyan-700 font-medium text-sm transition-colors duration-200"
                                            >
                                                Baca Selengkapnya →
                                            </Link>
                                            
                                            <span className="text-xs text-gray-400">
                                                {new Date(relatedPost.published_at).toLocaleDateString('id-ID', {
                                                    month: 'short',
                                                    day: 'numeric'
                                                })}
                                            </span>
                                        </div>
                                    </article>
                                ))}
                            </div>

                            <div className="text-center mt-12">
                                <Link
                                    href={route('blog.index')}
                                    className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
                                >
                                    📝 Lihat Semua Artikel
                                </Link>
                            </div>
                        </div>
                    </section>
                )}

                {/* CTA Section */}
                <section className="py-20 bg-gradient-to-r from-cyan-600 to-blue-600">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            🚀 Siap Wujudkan Ide Kreatif Anda?
                        </h2>
                        <p className="text-xl text-cyan-100 mb-8">
                            Dapatkan stiker dan label berkualitas tinggi dengan desain professional untuk bisnis Anda!
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href={route('order.create')}
                                className="bg-white hover:bg-gray-100 text-cyan-600 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 shadow-lg"
                            >
                                🛒 Pesan Sekarang
                            </Link>
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 shadow-lg"
                            >
                                💬 Konsultasi Gratis
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}