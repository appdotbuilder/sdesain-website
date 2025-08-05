import React from 'react';
import { Head, Link } from '@inertiajs/react';

interface Props {
    order: {
        id: number;
        customer_name: string;
        email: string;
        phone: string;
        product_type: string;
        size: string;
        material: string;
        finish: string;
        quantity: number;
        created_at: string;
    };
    [key: string]: unknown;
}

export default function OrderSuccess({ order }: Props) {
    const whatsappNumber = "083845513702";
    const orderDetails = `Halo S-Desain! Saya baru saja submit order #${order.id}. Nama: ${order.customer_name}, Produk: ${order.product_type}, Qty: ${order.quantity}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderDetails)}`;

    const getProductTypeName = (type: string) => {
        const types: Record<string, string> = {
            'food_labels': 'Label Makanan',
            'bottle_labels': 'Label Botol', 
            'packaging_labels': 'Label Kemasan',
            'custom': 'Custom'
        };
        return types[type] || type;
    };

    const getMaterialName = (material: string) => {
        const materials: Record<string, string> = {
            'standard': 'Standard',
            'premium': 'Premium'
        };
        return materials[material] || material;
    };

    const getFinishName = (finish: string) => {
        const finishes: Record<string, string> = {
            'glossy': 'Glossy (Mengkilap)',
            'matte': 'Matte (Doff)',
            'transparent': 'Transparent'
        };
        return finishes[finish] || finish;
    };

    return (
        <>
            <Head title="Pesanan Berhasil - S-Desain" />
            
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
                    {/* Success Message */}
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                            <span className="text-4xl">✅</span>
                        </div>
                        
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Pesanan Berhasil Dikirim! 🎉
                        </h1>
                        
                        <p className="text-lg text-gray-600 mb-8">
                            Terima kasih <strong>{order.customer_name}</strong>! Pesanan Anda telah kami terima dan akan segera diproses.
                        </p>

                        <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-6 mb-8">
                            <h2 className="text-xl font-semibold text-cyan-800 mb-2">
                                📋 Nomor Pesanan: #{order.id}
                            </h2>
                            <p className="text-cyan-700">
                                Simpan nomor pesanan ini untuk referensi Anda
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Order Details */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-lg shadow-md p-8">
                                <h3 className="text-xl font-semibold text-gray-900 mb-6">
                                    📦 Detail Pesanan
                                </h3>

                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-500">Nama Pelanggan</label>
                                            <p className="text-lg text-gray-900">{order.customer_name}</p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-500">Email</label>
                                            <p className="text-lg text-gray-900">{order.email}</p>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-500">Nomor Telepon</label>
                                        <p className="text-lg text-gray-900">{order.phone}</p>
                                    </div>

                                    <hr className="my-6" />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-500">Jenis Produk</label>
                                            <p className="text-lg text-gray-900">{getProductTypeName(order.product_type)}</p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-500">Ukuran</label>
                                            <p className="text-lg text-gray-900">{order.size}</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-500">Bahan</label>
                                            <p className="text-lg text-gray-900">{getMaterialName(order.material)}</p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-500">Finishing</label>
                                            <p className="text-lg text-gray-900">{getFinishName(order.finish)}</p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-500">Jumlah</label>
                                            <p className="text-lg text-gray-900 font-semibold">{order.quantity.toLocaleString()} pcs</p>
                                        </div>
                                    </div>

                                    <hr className="my-6" />

                                    <div>
                                        <label className="block text-sm font-medium text-gray-500">Tanggal Pesanan</label>
                                        <p className="text-lg text-gray-900">
                                            {new Date(order.created_at).toLocaleDateString('id-ID', {
                                                weekday: 'long',
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Next Steps */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                    🚀 Langkah Selanjutnya
                                </h3>
                                
                                <div className="space-y-4">
                                    <div className="flex items-start">
                                        <span className="inline-flex items-center justify-center w-8 h-8 bg-cyan-100 text-cyan-600 rounded-full text-sm font-semibold mr-3 mt-0.5">
                                            1
                                        </span>
                                        <div>
                                            <p className="font-medium text-gray-900">Konfirmasi Pesanan</p>
                                            <p className="text-sm text-gray-600">Tim kami akan menghubungi Anda dalam 1-2 jam untuk konfirmasi detail dan pembayaran</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <span className="inline-flex items-center justify-center w-8 h-8 bg-cyan-100 text-cyan-600 rounded-full text-sm font-semibold mr-3 mt-0.5">
                                            2
                                        </span>
                                        <div>
                                            <p className="font-medium text-gray-900">Desain & Produksi</p>
                                            <p className="text-sm text-gray-600">Kami akan mulai mengerjakan desain dan produksi setelah pembayaran</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <span className="inline-flex items-center justify-center w-8 h-8 bg-cyan-100 text-cyan-600 rounded-full text-sm font-semibold mr-3 mt-0.5">
                                            3
                                        </span>
                                        <div>
                                            <p className="font-medium text-gray-900">Pengiriman</p>
                                            <p className="text-sm text-gray-600">Pesanan akan dikirim sesuai dengan alamat yang disepakati</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-green-50 rounded-lg p-6 mb-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                    💬 Hubungi Kami Langsung
                                </h3>
                                <p className="text-sm text-gray-600 mb-4">
                                    Untuk mempercepat proses, Anda bisa langsung menghubungi kami via WhatsApp dengan menyertakan nomor pesanan.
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

                            <div className="bg-cyan-50 rounded-lg p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                    ℹ️ Informasi Penting
                                </h3>
                                <ul className="space-y-2 text-sm text-gray-600">
                                    <li className="flex items-start">
                                        <span className="text-cyan-500 mr-2">•</span>
                                        Waktu produksi: 2-5 hari kerja
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-cyan-500 mr-2">•</span>
                                        Gratis revisi desain hingga 3x
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-cyan-500 mr-2">•</span>
                                        Garansi kualitas cetak
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-cyan-500 mr-2">•</span>
                                        Konsultasi gratis kapan saja
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="text-center mt-12">
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href={route('home')}
                                className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
                            >
                                🏠 Kembali ke Beranda
                            </Link>
                            
                            <Link
                                href={route('order.create')}
                                className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
                            >
                                🛒 Pesan Lagi
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}