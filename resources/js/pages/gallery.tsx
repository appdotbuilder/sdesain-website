import React from 'react';
import { Head, Link, router } from '@inertiajs/react';

interface Props {
    galleryItems: {
        data: Array<{
            id: number;
            title: string;
            description: string | null;
            image_path: string;
            category: string;
            created_at: string;
        }>;
        links: Array<{
            url: string | null;
            label: string;
            active: boolean;
        }>;
    };
    categories: Record<string, string>;
    currentCategory: string;
    [key: string]: unknown;
}

export default function Gallery({ galleryItems, categories, currentCategory }: Props) {
    const whatsappNumber = "083845513702";
    const whatsappMessage = "Halo S-Desain! Saya tertarik dengan hasil karya di galeri Anda.";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    const handleCategoryChange = (category: string) => {
        router.get(route('gallery'), 
            category === 'all' ? {} : { category },
            { preserveState: true, replace: true }
        );
    };

    const getCategoryIcon = (category: string) => {
        const icons: Record<string, string> = {
            'all': '🖼️',
            'food_labels': '🍕',
            'bottle_labels': '🍶',
            'packaging_labels': '📦',
            'custom': '✨'
        };
        return icons[category] || '📄';
    };

    return (
        <>
            <Head title="Galeri - S-Desain" />
            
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
                                <span className="text-cyan-600 px-3 py-2 rounded-md text-sm font-medium font-semibold">
                                    Galeri
                                </span>
                                <Link href={route('testimonials')} className="text-gray-900 hover:text-cyan-600 px-3 py-2 rounded-md text-sm font-medium">
                                    Testimoni
                                </Link>
                                <Link href={route('blog.index')} className="text-gray-900 hover:text-cyan-600 px-3 py-2 rounded-md text-sm font-medium">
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
                {/* Header */}
                <section className="bg-gradient-to-br from-cyan-50 to-blue-50 py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            🖼️ Galeri Karya Kami
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Lihat berbagai proyek stiker dan label berkualitas tinggi yang telah kami kerjakan untuk berbagai klien
                        </p>
                    </div>
                </section>

                {/* Category Filter */}
                <section className="py-12 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                                📂 Filter Kategori
                            </h2>
                            <div className="flex flex-wrap justify-center gap-3">
                                {Object.entries(categories).map(([key, label]) => (
                                    <button
                                        key={key}
                                        onClick={() => handleCategoryChange(key)}
                                        className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2 ${
                                            currentCategory === key
                                                ? 'bg-cyan-600 text-white shadow-lg'
                                                : 'bg-white text-gray-700 hover:bg-cyan-50 hover:text-cyan-600 border border-gray-200'
                                        }`}
                                    >
                                        <span>{getCategoryIcon(key)}</span>
                                        <span>{label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Gallery Grid */}
                <section className="py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {galleryItems.data.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {galleryItems.data.map((item) => (
                                        <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                                            <div className="relative overflow-hidden">
                                                <img
                                                    src={`/storage/${item.image_path}`}
                                                    alt={item.title}
                                                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                                    onError={(e) => {
                                                        const target = e.target as HTMLImageElement;
                                                        target.src = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23f3f4f6"/><text x="200" y="150" text-anchor="middle" fill="%236b7280" font-family="Arial" font-size="16">🖼️ Preview Image</text></svg>`;
                                                    }}
                                                />
                                                <div className="absolute top-2 right-2">
                                                    <span className="bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                                                        {getCategoryIcon(item.category)}
                                                    </span>
                                                </div>
                                            </div>
                                            
                                            <div className="p-4">
                                                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
                                                    {item.title}
                                                </h3>
                                                {item.description && (
                                                    <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                                                        {item.description}
                                                    </p>
                                                )}
                                                
                                                <div className="flex justify-between items-center">
                                                    <span className="text-xs text-gray-500">
                                                        {categories[item.category] || item.category}
                                                    </span>
                                                    <span className="text-xs text-gray-400">
                                                        {new Date(item.created_at).toLocaleDateString('id-ID')}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Pagination */}
                                {galleryItems.links && galleryItems.links.length > 3 && (
                                    <div className="mt-12 flex justify-center">
                                        <nav className="flex space-x-2">
                                            {galleryItems.links.map((link, index) => (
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
                                <div className="text-6xl mb-6">🖼️</div>
                                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                                    Belum Ada Karya di Kategori Ini
                                </h3>
                                <p className="text-gray-600 mb-8">
                                    Galeri sedang dalam proses pengembangan. Silakan cek kategori lain atau hubungi kami untuk melihat portfolio lengkap.
                                </p>
                                <button
                                    onClick={() => handleCategoryChange('all')}
                                    className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
                                >
                                    🖼️ Lihat Semua Karya
                                </button>
                            </div>
                        )}
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-gradient-to-r from-cyan-600 to-blue-600">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            🎨 Ingin Karya Seperti Ini?
                        </h2>
                        <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
                            Tim designer professional kami siap membantu mewujudkan ide kreatif Anda menjadi stiker dan label berkualitas tinggi!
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
                                💬 Konsultasi Design
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}