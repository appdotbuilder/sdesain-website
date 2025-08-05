import React from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';



export default function OrderForm() {
    const { data, setData, processing, errors } = useForm({
        customer_name: '',
        email: '',
        phone: '',
        product_type: '',
        size: '',
        material: '',
        finish: '',
        quantity: 1,
        design_file: null as File | null,
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const formData = new FormData();
        Object.keys(data).forEach(key => {
            const value = data[key as keyof typeof data];
            if (key === 'design_file' && value) {
                formData.append(key, value as File);
            } else if (value !== null) {
                formData.append(key, String(value));
            }
        });

        router.post(route('order.store'), formData, {
            forceFormData: true,
            preserveState: true,
            preserveScroll: true,
        });
    };

    const whatsappNumber = "083845513702";
    const whatsappMessage = "Halo S-Desain! Saya ingin konsultasi tentang pemesanan stiker.";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    return (
        <>
            <Head title="Form Pemesanan - S-Desain" />
            
            {/* Navigation */}
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link href={route('home')} className="text-2xl font-bold text-cyan-600">
                            🎯 S-Desain
                        </Link>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200"
                        >
                            📱 WhatsApp
                        </a>
                    </div>
                </div>
            </nav>

            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            🛒 Form Pemesanan Stiker
                        </h1>
                        <p className="text-lg text-gray-600">
                            Isi form di bawah ini untuk memesan stiker custom Anda. Tim kami akan segera menghubungi Anda!
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Order Form */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-lg shadow-md p-8">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Customer Information */}
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                            👤 Informasi Pelanggan
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label htmlFor="customer_name" className="block text-sm font-medium text-gray-700 mb-2">
                                                    Nama Lengkap *
                                                </label>
                                                <input
                                                    type="text"
                                                    id="customer_name"
                                                    value={data.customer_name}
                                                    onChange={(e) => setData('customer_name', e.target.value)}
                                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                                                    placeholder="Masukkan nama lengkap"
                                                />
                                                {errors.customer_name && (
                                                    <p className="mt-1 text-sm text-red-600">{errors.customer_name}</p>
                                                )}
                                            </div>

                                            <div>
                                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                                    Email *
                                                </label>
                                                <input
                                                    type="email"
                                                    id="email"
                                                    value={data.email}
                                                    onChange={(e) => setData('email', e.target.value)}
                                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                                                    placeholder="contoh@email.com"
                                                />
                                                {errors.email && (
                                                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="mt-4">
                                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                                                Nomor Telepon/WhatsApp *
                                            </label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                value={data.phone}
                                                onChange={(e) => setData('phone', e.target.value)}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                                                placeholder="08xxxxxxxxxx"
                                            />
                                            {errors.phone && (
                                                <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Product Details */}
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                            📦 Detail Produk
                                        </h3>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label htmlFor="product_type" className="block text-sm font-medium text-gray-700 mb-2">
                                                    Jenis Produk *
                                                </label>
                                                <select
                                                    id="product_type"
                                                    value={data.product_type}
                                                    onChange={(e) => setData('product_type', e.target.value)}
                                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                                                >
                                                    <option value="">Pilih jenis produk</option>
                                                    <option value="food_labels">Label Makanan</option>
                                                    <option value="bottle_labels">Label Botol</option>
                                                    <option value="packaging_labels">Label Kemasan</option>
                                                    <option value="custom">Custom</option>
                                                </select>
                                                {errors.product_type && (
                                                    <p className="mt-1 text-sm text-red-600">{errors.product_type}</p>
                                                )}
                                            </div>

                                            <div>
                                                <label htmlFor="size" className="block text-sm font-medium text-gray-700 mb-2">
                                                    Ukuran *
                                                </label>
                                                <input
                                                    type="text"
                                                    id="size"
                                                    value={data.size}
                                                    onChange={(e) => setData('size', e.target.value)}
                                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                                                    placeholder="Contoh: 5x5cm, A4, A3"
                                                />
                                                {errors.size && (
                                                    <p className="mt-1 text-sm text-red-600">{errors.size}</p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                                            <div>
                                                <label htmlFor="material" className="block text-sm font-medium text-gray-700 mb-2">
                                                    Bahan *
                                                </label>
                                                <select
                                                    id="material"
                                                    value={data.material}
                                                    onChange={(e) => setData('material', e.target.value)}
                                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                                                >
                                                    <option value="">Pilih bahan</option>
                                                    <option value="standard">Standard</option>
                                                    <option value="premium">Premium</option>
                                                </select>
                                                {errors.material && (
                                                    <p className="mt-1 text-sm text-red-600">{errors.material}</p>
                                                )}
                                            </div>

                                            <div>
                                                <label htmlFor="finish" className="block text-sm font-medium text-gray-700 mb-2">
                                                    Finishing *
                                                </label>
                                                <select
                                                    id="finish"
                                                    value={data.finish}
                                                    onChange={(e) => setData('finish', e.target.value)}
                                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                                                >
                                                    <option value="">Pilih finishing</option>
                                                    <option value="glossy">Glossy (Mengkilap)</option>
                                                    <option value="matte">Matte (Doff)</option>
                                                    <option value="transparent">Transparent</option>
                                                </select>
                                                {errors.finish && (
                                                    <p className="mt-1 text-sm text-red-600">{errors.finish}</p>
                                                )}
                                            </div>

                                            <div>
                                                <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
                                                    Jumlah *
                                                </label>
                                                <input
                                                    type="number"
                                                    id="quantity"
                                                    min="1"
                                                    max="10000"
                                                    value={data.quantity}
                                                    onChange={(e) => setData('quantity', parseInt(e.target.value) || 1)}
                                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                                                />
                                                {errors.quantity && (
                                                    <p className="mt-1 text-sm text-red-600">{errors.quantity}</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Design Upload */}
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                            🎨 Upload Desain
                                        </h3>
                                        <div>
                                            <label htmlFor="design_file" className="block text-sm font-medium text-gray-700 mb-2">
                                                File Desain (Opsional)
                                            </label>
                                            <input
                                                type="file"
                                                id="design_file"
                                                accept=".jpg,.jpeg,.png,.pdf,.ai,.psd"
                                                onChange={(e) => setData('design_file', e.target.files?.[0] || null)}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                                            />
                                            <p className="mt-1 text-sm text-gray-500">
                                                Format yang didukung: JPEG, PNG, PDF, AI, PSD (Max: 10MB)
                                            </p>
                                            <p className="mt-1 text-sm text-cyan-600">
                                                💡 Tidak punya desain? Tidak masalah! Kami menyediakan layanan desain gratis.
                                            </p>
                                            {errors.design_file && (
                                                <p className="mt-1 text-sm text-red-600">{errors.design_file}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Notes */}
                                    <div>
                                        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                                            Catatan Tambahan
                                        </label>
                                        <textarea
                                            id="notes"
                                            rows={4}
                                            value={data.notes}
                                            onChange={(e) => setData('notes', e.target.value)}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                                            placeholder="Tulis catatan atau permintaan khusus di sini..."
                                        />
                                        {errors.notes && (
                                            <p className="mt-1 text-sm text-red-600">{errors.notes}</p>
                                        )}
                                    </div>

                                    {/* Submit Button */}
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="flex-1 bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
                                        >
                                            {processing ? '🔄 Mengirim...' : '🛒 Kirim Pesanan'}
                                        </button>
                                        
                                        <Link
                                            href={route('home')}
                                            className="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold text-center transition-colors duration-200"
                                        >
                                            ↩️ Kembali
                                        </Link>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Sidebar Info */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                    ℹ️ Informasi Pemesanan
                                </h3>
                                <ul className="space-y-3 text-sm text-gray-600">
                                    <li className="flex items-start">
                                        <span className="text-green-500 mr-2">✅</span>
                                        Gratis desain untuk setiap pemesanan
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-green-500 mr-2">✅</span>
                                        Konsultasi gratis via WhatsApp
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-green-500 mr-2">✅</span>
                                        Berbagai pilihan bahan dan finishing
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-green-500 mr-2">✅</span>
                                        Pengerjaan cepat dan berkualitas
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-green-500 mr-2">✅</span>
                                        Harga kompetitif dan terjangkau
                                    </li>
                                </ul>
                            </div>

                            <div className="bg-green-50 rounded-lg p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                    💬 Butuh Konsultasi?
                                </h3>
                                <p className="text-sm text-gray-600 mb-4">
                                    Tim kami siap membantu Anda memilih spesifikasi yang tepat untuk kebutuhan bisnis Anda.
                                </p>
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block w-full bg-green-500 hover:bg-green-600 text-white text-center px-4 py-3 rounded-lg font-semibold transition-colors duration-200"
                                >
                                    📱 Chat WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}