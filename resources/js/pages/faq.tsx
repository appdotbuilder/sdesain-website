import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';



interface FAQItem {
    question: string;
    answer: string;
    category: string;
}

export default function FAQ() {
    const [activeCategory, setActiveCategory] = useState('semua');
    const [openItems, setOpenItems] = useState<number[]>([]);

    const whatsappNumber = "083845513702";
    const whatsappMessage = "Halo S-Desain! Saya punya pertanyaan yang tidak ada di FAQ.";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    const categories = {
        'semua': 'Semua Pertanyaan',
        'pemesanan': 'Pemesanan',
        'produk': 'Produk & Bahan',
        'desain': 'Desain',
        'pembayaran': 'Pembayaran',
        'pengiriman': 'Pengiriman'
    };

    const faqData: FAQItem[] = [
        // Pemesanan
        {
            question: "Bagaimana cara memesan stiker di S-Desain?",
            answer: "Anda bisa memesan melalui form online di website, atau langsung chat WhatsApp kami. Isi detail produk yang diinginkan, dan tim kami akan segera menghubungi Anda untuk konfirmasi.",
            category: "pemesanan"
        },
        {
            question: "Berapa minimum order yang bisa dipesan?",
            answer: "Minimum order kami adalah 1 pcs untuk semua jenis stiker. Namun untuk harga yang lebih ekonomis, kami sarankan order minimal 50-100 pcs.",
            category: "pemesanan"
        },
        {
            question: "Apakah bisa pesan dalam jumlah sedikit?",
            answer: "Ya, tentu saja! Kami melayani pesanan mulai dari 1 pcs. Cocok untuk testing design atau kebutuhan personal.",
            category: "pemesanan"
        },

        // Produk & Bahan
        {
            question: "Apa perbedaan bahan Standard dan Premium?",
            answer: "Bahan Standard cocok untuk penggunaan indoor dengan daya tahan 1-2 tahun. Bahan Premium lebih tahan lama (3-5 tahun), tahan cuaca, anti UV, dan cocok untuk outdoor.",
            category: "produk"
        },
        {
            question: "Apakah stiker tahan air?",
            answer: "Ya, semua stiker kami menggunakan bahan waterproof yang tahan air dan lembab. Cocok untuk kemasan minuman, botol, dan penggunaan outdoor.",
            category: "produk"
        },
        {
            question: "Apa itu food grade? Apakah aman untuk makanan?",
            answer: "Food grade adalah bahan yang aman bersentuhan langsung dengan makanan. Bahan ini sudah lolos uji keamanan pangan dan tidak mengandung zat berbahaya.",
            category: "produk"
        },
        {
            question: "Perbedaan finishing Glossy, Matte, dan Transparent?",
            answer: "Glossy memberikan tampilan mengkilap dan warna lebih cerah. Matte memberikan kesan elegan tidak mengkilap. Transparent cocok untuk efek see-through pada kaca atau plastik bening.",
            category: "produk"
        },

        // Desain
        {
            question: "Apakah benar desain gratis untuk setiap pemesanan?",
            answer: "Ya benar! Setiap pemesanan stiker mendapat layanan desain gratis dari tim designer professional kami. Termasuk revisi unlimited hingga Anda puas.",
            category: "desain"
        },
        {
            question: "Saya sudah punya desain sendiri, bagaimana?",
            answer: "Silakan upload file desain Anda melalui form pemesanan. Kami akan cek kualitas dan kesesuaian untuk cetak. Jika perlu penyesuaian, kami akan bantu gratiskan.",
            category: "desain"
        },
        {
            question: "Format file desain apa yang diterima?",
            answer: "Kami menerima file dalam format: AI, PSD, PDF, PNG, JPG, CDR. Untuk hasil terbaik, gunakan format vector seperti AI atau PDF dengan resolusi tinggi.",
            category: "desain"
        },
        {
            question: "Berapa lama proses desain?",
            answer: "Proses desain biasanya 1-2 hari kerja. Setelah desain selesai, kami akan kirim preview untuk approval sebelum masuk tahap produksi.",
            category: "desain"
        },

        // Pembayaran
        {
            question: "Apa saja metode pembayaran yang tersedia?",
            answer: "Kami menerima pembayaran melalui: Transfer Bank (BCA, Mandiri, BRI, BNI), E-wallet (OVO, GoPay, Dana), dan pembayaran tunai untuk wilayah Bandung.",
            category: "pembayaran"
        },
        {
            question: "Kapan pembayaran harus dilakukan?",
            answer: "Pembayaran dilakukan setelah konfirmasi pesanan dan persetujuan desain. Kami akan mulai produksi setelah pembayaran dikonfirmasi.",
            category: "pembayaran"
        },
        {
            question: "Apakah ada sistem DP atau bayar penuh?",
            answer: "Untuk order di atas 500 pcs, Anda bisa bayar DP 50% di awal dan pelunasan sebelum pengiriman. Order di bawah 500 pcs dibayar penuh di awal.",
            category: "pembayaran"
        },

        // Pengiriman
        {
            question: "Berapa lama waktu pengerjaan stiker?",
            answer: "Waktu pengerjaan standard 2-5 hari kerja setelah desain approved dan pembayaran dikonfirmasi. Untuk rush order bisa diatur dengan biaya tambahan.",
            category: "pengiriman"
        },
        {
            question: "Apakah ada layanan pengiriman ke luar kota?",
            answer: "Ya, kami melayani pengiriman ke seluruh Indonesia melalui JNE, J&T, SiCepat, dan ekspedisi lainnya. Biaya pengiriman ditanggung pembeli.",
            category: "pengiriman"
        },
        {
            question: "Bagaimana cara pengiriman untuk wilayah Bandung?",
            answer: "Untuk wilayah Bandung dan sekitarnya, tersedia layanan antar langsung dengan biaya sesuai jarak. Bisa juga pickup di lokasi kami di Cileunyi.",
            category: "pengiriman"
        }
    ];

    const filteredFAQ = activeCategory === 'semua' 
        ? faqData 
        : faqData.filter(item => item.category === activeCategory);

    const toggleItem = (index: number) => {
        setOpenItems(prev => 
            prev.includes(index) 
                ? prev.filter(i => i !== index)
                : [...prev, index]
        );
    };

    return (
        <>
            <Head title="FAQ - S-Desain" />
            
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
                                <Link href={route('blog.index')} className="text-gray-900 hover:text-cyan-600 px-3 py-2 rounded-md text-sm font-medium">
                                    Blog
                                </Link>
                                <span className="text-cyan-600 px-3 py-2 rounded-md text-sm font-medium font-semibold">
                                    FAQ
                                </span>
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
                            ❓ Frequently Asked Questions
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Temukan jawaban untuk pertanyaan yang sering ditanyakan tentang produk dan layanan S-Desain
                        </p>
                    </div>
                </section>

                {/* FAQ Content */}
                <section className="py-20">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Category Filter */}
                        <div className="mb-12">
                            <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
                                📂 Kategori Pertanyaan
                            </h2>
                            <div className="flex flex-wrap justify-center gap-3">
                                {Object.entries(categories).map(([key, label]) => (
                                    <button
                                        key={key}
                                        onClick={() => setActiveCategory(key)}
                                        className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${
                                            activeCategory === key
                                                ? 'bg-cyan-600 text-white'
                                                : 'bg-white text-gray-700 hover:bg-cyan-50 hover:text-cyan-600'
                                        }`}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* FAQ Items */}
                        <div className="space-y-4">
                            {filteredFAQ.map((item, index) => (
                                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                                    <button
                                        onClick={() => toggleItem(index)}
                                        className="w-full px-6 py-4 text-left hover:bg-gray-50 transition-colors duration-200"
                                    >
                                        <div className="flex justify-between items-center">
                                            <h3 className="text-lg font-semibold text-gray-900 pr-4">
                                                {item.question}
                                            </h3>
                                            <div className={`transform transition-transform duration-200 ${
                                                openItems.includes(index) ? 'rotate-180' : ''
                                            }`}>
                                                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </div>
                                        </div>
                                    </button>
                                    
                                    {openItems.includes(index) && (
                                        <div className="px-6 pb-4">
                                            <div className="border-t border-gray-200 pt-4">
                                                <p className="text-gray-600 leading-relaxed">
                                                    {item.answer}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {filteredFAQ.length === 0 && (
                            <div className="text-center py-12">
                                <div className="text-6xl mb-4">🤔</div>
                                <p className="text-lg text-gray-600">
                                    Tidak ada pertanyaan dalam kategori ini.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Contact Section */}
                <section className="py-20 bg-white">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            🤝 Masih Ada Pertanyaan?
                        </h2>
                        <p className="text-lg text-gray-600 mb-8">
                            Tim customer service kami siap membantu Anda 24/7 melalui WhatsApp
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                            <div className="text-center">
                                <div className="text-3xl mb-2">⚡</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Respon Cepat</h3>
                                <p className="text-gray-600 text-sm">Balasan dalam 5-10 menit</p>
                            </div>
                            
                            <div className="text-center">
                                <div className="text-3xl mb-2">🧠</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Expert Advice</h3>
                                <p className="text-gray-600 text-sm">Konsultasi dari ahli desain</p>
                            </div>
                            
                            <div className="text-center">
                                <div className="text-3xl mb-2">🆓</div>
                                <h3 className="font-semibold text-gray-900 mb-2">Gratis Konsultasi</h3>
                                <p className="text-gray-600 text-sm">Tidak ada biaya konsultasi</p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 shadow-lg"
                            >
                                💬 Chat WhatsApp
                            </a>
                            
                            <Link
                                href={route('order.create')}
                                className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 shadow-lg"
                            >
                                🛒 Langsung Pesan
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}