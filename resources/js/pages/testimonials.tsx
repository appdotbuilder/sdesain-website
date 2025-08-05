import React from 'react';
import { Head, Link, router } from '@inertiajs/react';

interface Props {
    testimonials: {
        data: Array<{
            id: number;
            name: string;
            company: string | null;
            content: string;
            rating: number;
            avatar: string | null;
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

export default function Testimonials({ testimonials }: Props) {
    const whatsappNumber = "083845513702";
    const whatsappMessage = "Halo S-Desain! Saya juga ingin mendapatkan layanan yang berkualitas seperti testimoni yang saya baca.";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    const renderStars = (rating: number) => {
        return (
            <div className="flex space-x-1">
                {[...Array(5)].map((_, index) => (
                    <span
                        key={index}
                        className={index < rating ? 'text-yellow-400' : 'text-gray-300'}
                    >
                        ⭐
                    </span>
                ))}
            </div>
        );
    };

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(word => word.charAt(0))
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <>
            <Head title="Testimoni - S-Desain" />
            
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
                                <span className="text-cyan-600 px-3 py-2 rounded-md text-sm font-medium font-semibold">
                                    Testimoni
                                </span>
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
                            💬 Testimoni Pelanggan
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Kepuasan pelanggan adalah prioritas utama kami. Lihat apa kata mereka tentang kualitas produk dan layanan S-Desain
                        </p>
                    </div>
                </section>

                {/* Statistics */}
                <section className="py-12 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                            <div className="p-6">
                                <div className="text-3xl mb-2">⭐</div>
                                <div className="text-3xl font-bold text-cyan-600 mb-2">4.9/5</div>
                                <p className="text-gray-600">Rating Rata-rata</p>
                            </div>
                            
                            <div className="p-6">
                                <div className="text-3xl mb-2">👥</div>
                                <div className="text-3xl font-bold text-cyan-600 mb-2">500+</div>
                                <p className="text-gray-600">Pelanggan Puas</p>
                            </div>
                            
                            <div className="p-6">
                                <div className="text-3xl mb-2">📦</div>
                                <div className="text-3xl font-bold text-cyan-600 mb-2">1000+</div>
                                <p className="text-gray-600">Proyek Selesai</p>
                            </div>
                            
                            <div className="p-6">
                                <div className="text-3xl mb-2">🔄</div>
                                <div className="text-3xl font-bold text-cyan-600 mb-2">95%</div>
                                <p className="text-gray-600">Repeat Order</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Testimonials Grid */}
                <section className="py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {testimonials.data.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {testimonials.data.map((testimonial) => (
                                        <div key={testimonial.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
                                            {/* Rating */}
                                            <div className="mb-4">
                                                {renderStars(testimonial.rating)}
                                            </div>

                                            {/* Content */}
                                            <blockquote className="text-gray-600 italic mb-6 leading-relaxed">
                                                "{testimonial.content}"
                                            </blockquote>

                                            {/* Customer Info */}
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 mr-4">
                                                    {testimonial.avatar ? (
                                                        <img
                                                            src={`/storage/${testimonial.avatar}`}
                                                            alt={testimonial.name}
                                                            className="w-12 h-12 rounded-full object-cover"
                                                            onError={(e) => {
                                                                const target = e.target as HTMLImageElement;
                                                                target.style.display = 'none';
                                                                const parent = target.parentElement;
                                                                if (parent) {
                                                                    parent.innerHTML = `
                                                                        <div class="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center">
                                                                            <span class="text-cyan-600 font-semibold text-sm">${getInitials(testimonial.name)}</span>
                                                                        </div>
                                                                    `;
                                                                }
                                                            }}
                                                        />
                                                    ) : (
                                                        <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center">
                                                            <span className="text-cyan-600 font-semibold text-sm">
                                                                {getInitials(testimonial.name)}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                                
                                                <div>
                                                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                                                    {testimonial.company && (
                                                        <p className="text-sm text-gray-500">{testimonial.company}</p>
                                                    )}
                                                    <p className="text-xs text-gray-400">
                                                        {new Date(testimonial.created_at).toLocaleDateString('id-ID', {
                                                            year: 'numeric',
                                                            month: 'long'
                                                        })}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Pagination */}
                                {testimonials.links && testimonials.links.length > 3 && (
                                    <div className="mt-12 flex justify-center">
                                        <nav className="flex space-x-2">
                                            {testimonials.links.map((link, index) => (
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
                                <div className="text-6xl mb-6">💬</div>
                                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                                    Belum Ada Testimoni
                                </h3>
                                <p className="text-gray-600 mb-8">
                                    Jadilah yang pertama memberikan testimoni untuk layanan S-Desain!
                                </p>
                                <Link
                                    href={route('order.create')}
                                    className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
                                >
                                    🛒 Pesan Sekarang
                                </Link>
                            </div>
                        )}
                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                🏆 Mengapa Memilih S-Desain?
                            </h2>
                            <p className="text-lg text-gray-600">
                                Komitmen kami untuk memberikan yang terbaik bagi setiap pelanggan
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <div className="text-center p-6">
                                <div className="text-4xl mb-4">🎨</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">Desain Gratis</h3>
                                <p className="text-gray-600">
                                    Setiap pemesanan mendapat layanan desain profesional gratis dengan revisi unlimited
                                </p>
                            </div>

                            <div className="text-center p-6">
                                <div className="text-4xl mb-4">⚡</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">Pengerjaan Cepat</h3>
                                <p className="text-gray-600">
                                    Proses produksi yang efisien dengan waktu pengerjaan hanya 2-5 hari kerja
                                </p>
                            </div>

                            <div className="text-center p-6">
                                <div className="text-4xl mb-4">💎</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">Kualitas Premium</h3>
                                <p className="text-gray-600">
                                    Menggunakan bahan berkualitas tinggi dan teknologi cetak terdepan
                                </p>
                            </div>

                            <div className="text-center p-6">
                                <div className="text-4xl mb-4">💰</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">Harga Terjangkau</h3>
                                <p className="text-gray-600">
                                    Harga kompetitif dengan berbagai paket diskon untuk pemesanan dalam jumlah besar
                                </p>
                            </div>

                            <div className="text-center p-6">
                                <div className="text-4xl mb-4">🤝</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">Layanan Personal</h3>
                                <p className="text-gray-600">
                                    Tim customer service yang responsif dan siap membantu 24/7 via WhatsApp
                                </p>
                            </div>

                            <div className="text-center p-6">
                                <div className="text-4xl mb-4">🛡️</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">Garansi Kualitas</h3>
                                <p className="text-gray-600">
                                    Jaminan kualitas cetak dan bahan, dengan penggantian jika tidak sesuai standar
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-gradient-to-r from-cyan-600 to-blue-600">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            🌟 Bergabunglah dengan Ribuan Pelanggan Puas!
                        </h2>
                        <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
                            Rasakan sendiri kualitas produk dan layanan terbaik dari S-Desain. Kepuasan Anda adalah prioritas kami!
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
                                💬 Tanya Langsung
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}