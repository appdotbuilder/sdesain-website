import React from 'react';
import { Head, Link } from '@inertiajs/react';

interface Props {
    featuredGallery: Array<{
        id: number;
        title: string;
        description: string | null;
        image_path: string;
        category: string;
    }>;
    featuredTestimonials: Array<{
        id: number;
        name: string;
        company: string | null;
        content: string;
        rating: number;
    }>;
    latestBlogPosts: Array<{
        id: number;
        title: string;
        excerpt: string | null;
        slug: string;
        published_at: string;
    }>;
    [key: string]: unknown;
}

export default function Welcome({ featuredGallery, featuredTestimonials }: Props) {
    const whatsappNumber = "083845513702";
    const whatsappMessage = "Halo S-Desain! Saya tertarik dengan layanan stiker dan label Anda.";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    return (
        <>
            <Head title="S-Desain - Stiker Unik, Branding Makin Asik!" />
            
            {/* Navigation */}
            <nav className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <div className="text-2xl font-bold text-cyan-600">
                                🎯 S-Desain
                            </div>
                        </div>
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-4">
                                <a href="#home" className="text-gray-900 hover:text-cyan-600 px-3 py-2 rounded-md text-sm font-medium">
                                    Beranda
                                </a>
                                <Link href={route('products')} className="text-gray-900 hover:text-cyan-600 px-3 py-2 rounded-md text-sm font-medium">
                                    Produk
                                </Link>
                                <Link href={route('gallery')} className="text-gray-900 hover:text-cyan-600 px-3 py-2 rounded-md text-sm font-medium">
                                    Galeri
                                </Link>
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

            {/* Hero Section */}
            <section id="home" className="bg-gradient-to-br from-cyan-50 to-blue-50 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                            <span className="text-cyan-600">🎯 S-Desain</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-700 mb-8 font-medium">
                            "Stiker Unik, Branding Makin Asik!"
                        </p>
                        <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
                            Layanan cetak stiker dan label custom berkualitas tinggi untuk kebutuhan branding bisnis Anda. 
                            Tersedia berbagai ukuran, bahan, dan finishing. Gratis desain setiap pemesanan!
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href={route('order.create')}
                                className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 shadow-lg"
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
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            🎨 Layanan Kami
                        </h2>
                        <p className="text-lg text-gray-600">
                            Solusi lengkap untuk kebutuhan stiker dan label bisnis Anda
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="text-center p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-200">
                            <div className="text-4xl mb-4">🍕</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Label Makanan</h3>
                            <p className="text-gray-600">Stiker khusus untuk kemasan makanan dengan bahan food grade</p>
                        </div>
                        
                        <div className="text-center p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-200">
                            <div className="text-4xl mb-4">🍶</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Label Botol</h3>
                            <p className="text-gray-600">Label tahan air untuk minuman dan produk cair lainnya</p>
                        </div>
                        
                        <div className="text-center p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-200">
                            <div className="text-4xl mb-4">📦</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Label Kemasan</h3>
                            <p className="text-gray-600">Stiker profesional untuk packaging produk retail</p>
                        </div>
                        
                        <div className="text-center p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-200">
                            <div className="text-4xl mb-4">✨</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Custom Design</h3>
                            <p className="text-gray-600">Desain custom sesuai kebutuhan dengan layanan gratis</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Specifications Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            📋 Spesifikasi Produk
                        </h2>
                        <p className="text-lg text-gray-600">
                            Berbagai pilihan ukuran, bahan, dan finishing untuk kebutuhan Anda
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                                📏 Ukuran Tersedia
                            </h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• Ukuran kecil: 3x3cm</li>
                                <li>• Ukuran sedang: 5x5cm, 7x7cm</li>
                                <li>• Ukuran besar: A5, A4, A3</li>
                                <li>• Custom size sesuai permintaan</li>
                            </ul>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                                🧱 Bahan Material
                            </h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• <strong>Standard:</strong> Vinyl berkualitas</li>
                                <li>• <strong>Premium:</strong> Bahan tahan lama</li>
                                <li>• Tahan air dan cuaca</li>
                                <li>• Food grade untuk makanan</li>
                            </ul>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                                ✨ Pilihan Finishing
                            </h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• <strong>Glossy:</strong> Mengkilap premium</li>
                                <li>• <strong>Matte (Doff):</strong> Elegan tidak mengkilap</li>
                                <li>• <strong>Transparent:</strong> Transparan modern</li>
                                <li>• Laminasi untuk perlindungan extra</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Gallery */}
            {featuredGallery && featuredGallery.length > 0 && (
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                🖼️ Hasil Karya Kami
                            </h2>
                            <p className="text-lg text-gray-600">
                                Lihat berbagai proyek stiker dan label yang telah kami kerjakan
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {featuredGallery.map((item) => (
                                <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
                                    <img
                                        src={`/storage/${item.image_path}`}
                                        alt={item.title}
                                        className="w-full h-48 object-cover"
                                    />
                                    <div className="p-4">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                                        {item.description && (
                                            <p className="text-gray-600 text-sm">{item.description}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="text-center mt-12">
                            <Link
                                href={route('gallery')}
                                className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
                            >
                                🖼️ Lihat Galeri Lengkap
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            {/* Testimonials */}
            {featuredTestimonials && featuredTestimonials.length > 0 && (
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                💬 Kata Pelanggan
                            </h2>
                            <p className="text-lg text-gray-600">
                                Testimoni dari pelanggan yang puas dengan layanan kami
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {featuredTestimonials.map((testimonial) => (
                                <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-md">
                                    <div className="flex mb-4">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <span key={i} className="text-yellow-400">⭐</span>
                                        ))}
                                    </div>
                                    <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
                                    <div>
                                        <p className="font-semibold text-gray-900">{testimonial.name}</p>
                                        {testimonial.company && (
                                            <p className="text-sm text-gray-500">{testimonial.company}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="text-center mt-12">
                            <Link
                                href={route('testimonials')}
                                className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
                            >
                                💬 Lihat Semua Testimoni
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            {/* Contact & Location */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            📍 Hubungi Kami
                        </h2>
                        <p className="text-lg text-gray-600">
                            Siap melayani kebutuhan stiker dan label Anda
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <div className="bg-gray-50 p-8 rounded-lg">
                                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Informasi Kontak</h3>
                                
                                <div className="space-y-4">
                                    <div className="flex items-center">
                                        <span className="text-2xl mr-4">📱</span>
                                        <div>
                                            <p className="font-medium text-gray-900">WhatsApp</p>
                                            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-green-700">
                                                083845513702
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-center">
                                        <span className="text-2xl mr-4">📧</span>
                                        <div>
                                            <p className="font-medium text-gray-900">Website</p>
                                            <p className="text-cyan-600">sdesain.digicreator.my.id</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center">
                                        <span className="text-2xl mr-4">📍</span>
                                        <div>
                                            <p className="font-medium text-gray-900">Lokasi</p>
                                            <p className="text-gray-600">Cileunyi, Bandung</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center">
                                        <span className="text-2xl mr-4">📱</span>
                                        <div>
                                            <p className="font-medium text-gray-900">Social Media</p>
                                            <p className="text-gray-600">@S-Desain (Instagram, TikTok, Facebook)</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center">
                                        <span className="text-2xl mr-4">🛒</span>
                                        <div>
                                            <p className="font-medium text-gray-900">Marketplace</p>
                                            <p className="text-gray-600">Shopee, Lazada, TikTok Shop</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
                                <div className="text-center">
                                    <span className="text-6xl mb-4 block">🗺️</span>
                                    <p className="text-lg font-medium text-gray-700">Google Maps</p>
                                    <p className="text-gray-600">Cileunyi, Bandung</p>
                                    <p className="text-sm text-gray-500 mt-2">
                                        (Akan diintegrasikan dengan Google Maps)
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-cyan-600 to-blue-600">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        🚀 Siap Meningkatkan Branding Bisnis Anda?
                    </h2>
                    <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
                        Dapatkan stiker dan label berkualitas tinggi dengan desain gratis. 
                        Hubungi kami sekarang untuk konsultasi!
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
                            💬 Chat WhatsApp
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="col-span-1 md:col-span-2">
                            <h3 className="text-2xl font-bold text-cyan-400 mb-4">🎯 S-Desain</h3>
                            <p className="text-gray-300 mb-4">
                                "Stiker Unik, Branding Makin Asik!"
                            </p>
                            <p className="text-gray-400 text-sm">
                                Layanan cetak stiker dan label custom berkualitas tinggi untuk kebutuhan branding bisnis Anda.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-lg font-semibold mb-4">Navigasi</h4>
                            <ul className="space-y-2 text-gray-300">
                                <li><Link href={route('products')} className="hover:text-cyan-400 transition-colors">Produk & Layanan</Link></li>
                                <li><Link href={route('gallery')} className="hover:text-cyan-400 transition-colors">Galeri</Link></li>
                                <li><Link href={route('testimonials')} className="hover:text-cyan-400 transition-colors">Testimoni</Link></li>
                                <li><Link href={route('blog.index')} className="hover:text-cyan-400 transition-colors">Blog</Link></li>
                                <li><Link href={route('faq')} className="hover:text-cyan-400 transition-colors">FAQ</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-lg font-semibold mb-4">Kontak</h4>
                            <ul className="space-y-2 text-gray-300">
                                <li>📱 WhatsApp: 083845513702</li>
                                <li>📍 Cileunyi, Bandung</li>
                                <li>🌐 sdesain.digicreator.my.id</li>
                                <li>📱 @S-Desain</li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-700 mt-8 pt-8 text-center">
                        <p className="text-gray-400">
                            © 2024 S-Desain. All rights reserved. Made with ❤️ for your branding needs.
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
}