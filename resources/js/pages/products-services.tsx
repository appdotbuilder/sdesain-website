import React from 'react';
import { Head, Link } from '@inertiajs/react';



export default function ProductsServices() {
    const whatsappNumber = "083845513702";
    const whatsappMessage = "Halo S-Desain! Saya tertarik dengan produk dan layanan Anda.";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    return (
        <>
            <Head title="Produk & Layanan - S-Desain" />
            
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
                                <span className="text-cyan-600 px-3 py-2 rounded-md text-sm font-medium font-semibold">
                                    Produk
                                </span>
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

            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <section className="bg-gradient-to-br from-cyan-50 to-blue-50 py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            📦 Produk & Layanan
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Solusi lengkap untuk kebutuhan stiker dan label bisnis Anda dengan kualitas terbaik dan harga terjangkau
                        </p>
                    </div>
                </section>

                {/* Product Categories */}
                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                🎨 Kategori Produk
                            </h2>
                            <p className="text-lg text-gray-600">
                                Berbagai jenis stiker dan label untuk kebutuhan bisnis Anda
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
                                <div className="text-center">
                                    <div className="text-5xl mb-4">🍕</div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Label Makanan</h3>
                                    <p className="text-gray-600 mb-4">
                                        Stiker khusus untuk kemasan makanan dengan bahan food grade yang aman dan tahan lama.
                                    </p>
                                    <ul className="text-sm text-gray-500 space-y-1 mb-6">
                                        <li>• Bahan food grade</li>
                                        <li>• Tahan minyak & air</li>
                                        <li>• Berbagai ukuran</li>
                                        <li>• Custom design</li>
                                    </ul>
                                    <div className="text-cyan-600 font-semibold">
                                        Mulai dari Rp 5.000
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
                                <div className="text-center">
                                    <div className="text-5xl mb-4">🍶</div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Label Botol</h3>
                                    <p className="text-gray-600 mb-4">
                                        Label tahan air untuk minuman dan produk cair dengan daya rekat kuat.
                                    </p>
                                    <ul className="text-sm text-gray-500 space-y-1 mb-6">
                                        <li>• Waterproof</li>
                                        <li>• Daya rekat kuat</li>
                                        <li>• Tahan suhu dingin</li>
                                        <li>• Finishing premium</li>
                                    </ul>
                                    <div className="text-cyan-600 font-semibold">
                                        Mulai dari Rp 7.000
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
                                <div className="text-center">
                                    <div className="text-5xl mb-4">📦</div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Label Kemasan</h3>
                                    <p className="text-gray-600 mb-4">
                                        Stiker profesional untuk packaging produk retail dengan tampilan menarik.
                                    </p>
                                    <ul className="text-sm text-gray-500 space-y-1 mb-6">
                                        <li>• Material premium</li>
                                        <li>• Cetak berkualitas tinggi</li>
                                        <li>• Berbagai finishing</li>
                                        <li>• Branding optimal</li>
                                    </ul>
                                    <div className="text-cyan-600 font-semibold">
                                        Mulai dari Rp 8.000
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
                                <div className="text-center">
                                    <div className="text-5xl mb-4">✨</div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Custom Design</h3>
                                    <p className="text-gray-600 mb-4">
                                        Desain custom sesuai kebutuhan dengan layanan konsultasi gratis.
                                    </p>
                                    <ul className="text-sm text-gray-500 space-y-1 mb-6">
                                        <li>• Desain gratis</li>
                                        <li>• Unlimited revisi</li>
                                        <li>• Konsultasi ahli</li>
                                        <li>• File design included</li>
                                    </ul>
                                    <div className="text-cyan-600 font-semibold">
                                        Gratis untuk semua order
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Detailed Specifications */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                📋 Spesifikasi Detail
                            </h2>
                            <p className="text-lg text-gray-600">
                                Pilihan lengkap untuk semua kebutuhan stiker dan label Anda
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Sizes */}
                            <div className="bg-gray-50 rounded-lg p-8">
                                <h3 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                                    📏 Ukuran Tersedia
                                </h3>
                                
                                <div className="space-y-4">
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-2">Ukuran Kecil</h4>
                                        <ul className="text-gray-600 space-y-1">
                                            <li>• 3x3 cm - Rp 3.000/lembar</li>
                                            <li>• 4x4 cm - Rp 4.000/lembar</li>
                                            <li>• 5x5 cm - Rp 5.000/lembar</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-2">Ukuran Sedang</h4>
                                        <ul className="text-gray-600 space-y-1">
                                            <li>• 7x7 cm - Rp 7.000/lembar</li>
                                            <li>• 10x10 cm - Rp 10.000/lembar</li>
                                            <li>• 15x15 cm - Rp 15.000/lembar</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-2">Ukuran Besar</h4>
                                        <ul className="text-gray-600 space-y-1">
                                            <li>• A5 (14.8x21 cm) - Rp 25.000/lembar</li>
                                            <li>• A4 (21x29.7 cm) - Rp 35.000/lembar</li>
                                            <li>• A3 (29.7x42 cm) - Rp 50.000/lembar</li>
                                        </ul>
                                    </div>

                                    <div className="bg-cyan-50 p-4 rounded-lg">
                                        <p className="text-sm text-cyan-700 font-medium">
                                            💡 Custom size tersedia sesuai kebutuhan!
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Materials */}
                            <div className="bg-gray-50 rounded-lg p-8">
                                <h3 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                                    🧱 Bahan Material
                                </h3>
                                
                                <div className="space-y-6">
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-2">Standard Material</h4>
                                        <p className="text-gray-600 mb-2">Vinyl berkualitas dengan daya tahan 1-2 tahun</p>
                                        <ul className="text-sm text-gray-500 space-y-1">
                                            <li>• Cocok untuk indoor</li>
                                            <li>• Ekonomis dan berkualitas</li>
                                            <li>• Mudah dipasang</li>
                                            <li>• Warna tajam dan cerah</li>
                                        </ul>
                                        <div className="mt-2 text-cyan-600 font-semibold">
                                            Harga Normal
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-2">Premium Material</h4>
                                        <p className="text-gray-600 mb-2">Bahan premium tahan lama 3-5 tahun</p>
                                        <ul className="text-sm text-gray-500 space-y-1">
                                            <li>• Tahan outdoor & cuaca</li>
                                            <li>• Anti UV dan fade resistant</li>
                                            <li>• Daya rekat super kuat</li>
                                            <li>• Kualitas profesional</li>
                                        </ul>
                                        <div className="mt-2 text-cyan-600 font-semibold">
                                            +30% dari harga normal
                                        </div>
                                    </div>

                                    <div className="bg-green-50 p-4 rounded-lg">
                                        <p className="text-sm text-green-700 font-medium">
                                            ✅ Food grade tersedia untuk kemasan makanan!
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Finishes */}
                            <div className="bg-gray-50 rounded-lg p-8">
                                <h3 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                                    ✨ Pilihan Finishing
                                </h3>
                                
                                <div className="space-y-6">
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-2">Glossy (Mengkilap)</h4>
                                        <p className="text-gray-600 mb-2">Finish mengkilap untuk tampilan premium</p>
                                        <ul className="text-sm text-gray-500 space-y-1">
                                            <li>• Warna lebih cerah dan tajam</li>
                                            <li>• Mudah dibersihkan</li>
                                            <li>• Tahan air dan noda</li>
                                            <li>• Cocok untuk indoor</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-2">Matte (Doff)</h4>
                                        <p className="text-gray-600 mb-2">Finish tidak mengkilap untuk kesan elegan</p>
                                        <ul className="text-sm text-gray-500 space-y-1">
                                            <li>• Tampilan sophisticated</li>
                                            <li>• Anti refleksi</li>
                                            <li>• Fingerprint resistant</li>
                                            <li>• Cocok untuk premium brand</li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-2">Transparent</h4>
                                        <p className="text-gray-600 mb-2">Stiker transparan untuk efek modern</p>
                                        <ul className="text-sm text-gray-500 space-y-1">
                                            <li>• Efek see-through</li>
                                            <li>• Cocok untuk kaca/plastik</li>
                                            <li>• Tampilan minimalis</li>
                                            <li>• Brand visibility tinggi</li>
                                        </ul>
                                    </div>

                                    <div className="bg-yellow-50 p-4 rounded-lg">
                                        <p className="text-sm text-yellow-700 font-medium">
                                            🌟 Laminasi tersedia untuk perlindungan ekstra!
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Pricing Table */}
                <section className="py-20 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                💰 Paket Harga Terbaik
                            </h2>
                            <p className="text-lg text-gray-600">
                                Harga transparan dengan diskon menarik untuk pemesanan dalam jumlah besar
                            </p>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full bg-white rounded-lg shadow-md overflow-hidden">
                                <thead className="bg-cyan-600 text-white">
                                    <tr>
                                        <th className="px-6 py-4 text-left font-semibold">Jumlah Order</th>
                                        <th className="px-6 py-4 text-left font-semibold">Diskon</th>
                                        <th className="px-6 py-4 text-left font-semibold">Harga per pcs</th>
                                        <th className="px-6 py-4 text-left font-semibold">Keterangan</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium">1 - 50 pcs</td>
                                        <td className="px-6 py-4">0%</td>
                                        <td className="px-6 py-4 text-cyan-600 font-semibold">Harga Normal</td>
                                        <td className="px-6 py-4 text-gray-600">Minimum order</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium">51 - 100 pcs</td>
                                        <td className="px-6 py-4 text-green-600 font-semibold">5%</td>
                                        <td className="px-6 py-4 text-cyan-600 font-semibold">-5% dari normal</td>
                                        <td className="px-6 py-4 text-gray-600">Recommended</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium">101 - 500 pcs</td>
                                        <td className="px-6 py-4 text-green-600 font-semibold">10%</td>
                                        <td className="px-6 py-4 text-cyan-600 font-semibold">-10% dari normal</td>
                                        <td className="px-6 py-4 text-gray-600">Popular choice</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium">501 - 1000 pcs</td>
                                        <td className="px-6 py-4 text-green-600 font-semibold">15%</td>
                                        <td className="px-6 py-4 text-cyan-600 font-semibold">-15% dari normal</td>
                                        <td className="px-6 py-4 text-gray-600">Best value</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50 bg-yellow-50">
                                        <td className="px-6 py-4 font-medium">1000+ pcs</td>
                                        <td className="px-6 py-4 text-green-600 font-semibold">20%</td>
                                        <td className="px-6 py-4 text-cyan-600 font-semibold">-20% dari normal</td>
                                        <td className="px-6 py-4 text-gray-600">💰 Super Deal!</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-8 bg-white rounded-lg p-6 shadow-md">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">📝 Catatan Penting:</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• Harga sudah termasuk desain gratis dan revisi unlimited</li>
                                <li>• Gratis konsultasi dan mock-up design sebelum produksi</li>
                                <li>• Estimasi waktu pengerjaan: 2-5 hari kerja</li>
                                <li>• Garansi kualitas cetak dan bahan</li>
                                <li>• Pengiriman ke seluruh Indonesia</li>
                            </ul>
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
                            Dapatkan penawaran khusus dan konsultasi gratis untuk kebutuhan stiker dan label bisnis Anda!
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