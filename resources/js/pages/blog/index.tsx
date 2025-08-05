import React from 'react';
import { Head, Link, router } from '@inertiajs/react';

interface Props {
    posts: {
        data: Array<{
            id: number;
            title: string;
            slug: string;
            excerpt: string | null;
            featured_image: string | null;
            published_at: string;
            created_at: string;
        }>;
        links: Array<{
            url: string | null;
            label: string;
            active: boolean;
        }>;
    };
    [key: string]: unknown;
}

export default function BlogIndex({ posts }: Props) {
    const whatsappNumber = "083845513702";
    const whatsappMessage = "Halo S-Desain! Saya baru membaca artikel blog Anda dan tertarik untuk berdiskusi lebih lanjut.";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    return (
        <>
            <Head title="Blog - S-Desain" />
            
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
                                <span className="text-cyan-600 px-3 py-2 rounded-md text-sm font-medium font-semibold">
                                    Blog
                                </span>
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
                {/* Header */}
                <section className="bg-gradient-to-br from-cyan-50 to-blue-50 py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            📝 Blog S-Desain
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Tips, inspirasi, dan panduan lengkap seputar desain stiker, branding, dan dunia percetakan untuk bisnis Anda
                        </p>
                    </div>
                </section>

                {/* Blog Posts */}
                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {posts.data.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {posts.data.map((post) => (
                                        <article key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                                            <div className="relative">
                                                {post.featured_image ? (
                                                    <img
                                                        src={`/storage/${post.featured_image}`}
                                                        alt={post.title}
                                                        className="w-full h-48 object-cover"
                                                        onError={(e) => {
                                                            const target = e.target as HTMLImageElement;
                                                            target.src = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="200" viewBox="0 0 400 200"><rect width="400" height="200" fill="%23f3f4f6"/><text x="200" y="100" text-anchor="middle" fill="%236b7280" font-family="Arial" font-size="16">📝 Blog Article</text></svg>`;
                                                        }}
                                                    />
                                                ) : (
                                                    <div className="w-full h-48 bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center">
                                                        <div className="text-center">
                                                            <div className="text-4xl mb-2">📝</div>
                                                            <p className="text-cyan-600 font-medium">Blog Article</p>
                                                        </div>
                                                    </div>
                                                )}
                                                
                                                <div className="absolute top-4 left-4">
                                                    <span className="bg-cyan-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                                                        {new Date(post.published_at).toLocaleDateString('id-ID', {
                                                            day: 'numeric',
                                                            month: 'short'
                                                        })}
                                                    </span>
                                                </div>
                                            </div>
                                            
                                            <div className="p-6">
                                                <h2 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2 hover:text-cyan-600 transition-colors">
                                                    <Link href={route('blog.show', post.slug)}>
                                                        {post.title}
                                                    </Link>
                                                </h2>
                                                
                                                {post.excerpt && (
                                                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                                                        {post.excerpt}
                                                    </p>
                                                )}
                                                
                                                <div className="flex justify-between items-center">
                                                    <Link
                                                        href={route('blog.show', post.slug)}
                                                        className="text-cyan-600 hover:text-cyan-700 font-medium text-sm transition-colors duration-200"
                                                    >
                                                        Baca Selengkapnya →
                                                    </Link>
                                                    
                                                    <span className="text-xs text-gray-400">
                                                        {new Date(post.published_at).toLocaleDateString('id-ID', {
                                                            year: 'numeric',
                                                            month: 'long',
                                                            day: 'numeric'
                                                        })}
                                                    </span>
                                                </div>
                                            </div>
                                        </article>
                                    ))}
                                </div>

                                {/* Pagination */}
                                {posts.links && posts.links.length > 3 && (
                                    <div className="mt-12 flex justify-center">
                                        <nav className="flex space-x-2">
                                            {posts.links.map((link, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => {
                                                        if (link.url) {
                                                            router.get(link.url);
                                                        }
                                                    }}
                                                    disabled={!link.url}
                                                    className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                                                        link.active
                                                            ? 'bg-cyan-600 text-white'
                                                            : link.url
                                                            ? 'bg-white text-gray-700 hover:bg-cyan-50 hover:text-cyan-600 border border-gray-200'
                                                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                    }`}
                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                />
                                            ))}
                                        </nav>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-20">
                                <div className="text-6xl mb-6">📝</div>
                                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                                    Blog Sedang Dalam Pengembangan
                                </h3>
                                <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                                    Kami sedang menyiapkan konten-konten menarik seputar tips desain, panduan branding, 
                                    dan inspirasi kreatif untuk bisnis Anda. Stay tuned!
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
                                    >
                                        💬 Chat untuk Updates
                                    </a>
                                    <Link
                                        href={route('home')}
                                        className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
                                    >
                                        🏠 Kembali ke Beranda
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                {/* Newsletter Signup */}
                <section className="py-20 bg-white">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            📧 Dapatkan Tips Desain Terbaru
                        </h2>
                        <p className="text-lg text-gray-600 mb-8">
                            Bergabunglah dengan komunitas kreatif kami dan dapatkan tips, inspirasi, dan panduan terbaru langsung ke WhatsApp Anda
                        </p>
                        
                        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-8">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                <div className="text-center">
                                    <div className="text-3xl mb-2">💡</div>
                                    <h3 className="font-semibold text-gray-900 mb-2">Tips Desain</h3>
                                    <p className="text-gray-600 text-sm">Panduan praktis membuat desain yang menarik</p>
                                </div>
                                
                                <div className="text-center">
                                    <div className="text-3xl mb-2">📈</div>
                                    <h3 className="font-semibold text-gray-900 mb-2">Strategi Branding</h3>
                                    <p className="text-gray-600 text-sm">Cara meningkatkan brand awareness bisnis</p>
                                </div>
                                
                                <div className="text-center">
                                    <div className="text-3xl mb-2">🎨</div>
                                    <h3 className="font-semibold text-gray-900 mb-2">Inspirasi Kreatif</h3>
                                    <p className="text-gray-600 text-sm">Ide-ide fresh untuk proyek Anda</p>
                                </div>
                            </div>

                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 shadow-lg inline-block"
                            >
                                📱 Join WhatsApp Channel
                            </a>
                        </div>
                    </div>
                </section>

                {/* Popular Topics */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                🔥 Topik Populer
                            </h2>
                            <p className="text-lg text-gray-600">
                                Artikel dan panduan yang paling banyak dibaca oleh pengunjung kami
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="bg-white rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-200">
                                <div className="text-3xl mb-3">🎨</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Panduan Desain Label</h3>
                                <p className="text-gray-600 text-sm">Tips membuat label produk yang eye-catching</p>
                            </div>

                            <div className="bg-white rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-200">
                                <div className="text-3xl mb-3">🏪</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Branding UMKM</h3>
                                <p className="text-gray-600 text-sm">Strategi branding efektif untuk usaha kecil</p>
                            </div>

                            <div className="bg-white rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-200">
                                <div className="text-3xl mb-3">🖨️</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Teknik Printing</h3>
                                <p className="text-gray-600 text-sm">Mengenal berbagai teknik cetak modern</p>
                            </div>

                            <div className="bg-white rounded-lg p-6 text-center hover:shadow-md transition-shadow duration-200">
                                <div className="text-3xl mb-3">💰</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Tips Hemat Cetak</h3>
                                <p className="text-gray-600 text-sm">Cara menghemat budget cetak tanpa mengurangi kualitas</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}