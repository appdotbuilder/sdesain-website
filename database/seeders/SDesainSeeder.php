<?php

namespace Database\Seeders;

use App\Models\BlogPost;
use App\Models\GalleryItem;
use App\Models\Testimonial;
use Illuminate\Database\Seeder;

class SDesainSeeder extends Seeder
{
    /**
     * Run the seeder.
     */
    public function run(): void
    {
        // Create sample testimonials
        $testimonials = [
            [
                'name' => 'Andi Susanto',
                'company' => 'Bakery Nusantara',
                'content' => 'Pelayanan S-Desain sangat memuaskan! Label untuk produk roti kami terlihat sangat profesional dan menarik pelanggan. Desain gratis dan hasil cetak berkualitas tinggi.',
                'rating' => 5,
                'featured' => true,
            ],
            [
                'name' => 'Sari Indah',
                'company' => 'Minuman Segar Sari',
                'content' => 'Label botol minuman kami jadi terlihat premium setelah menggunakan jasa S-Desain. Waterproof dan tahan lama, sangat cocok untuk produk minuman.',
                'rating' => 5,
                'featured' => true,
            ],
            [
                'name' => 'Budi Hartono',
                'company' => 'Kemasan Prima',
                'content' => 'Harga terjangkau dengan kualitas premium. Tim designer sangat responsif dan membantu. Pasti akan order lagi untuk kebutuhan packaging selanjutnya.',
                'rating' => 5,
                'featured' => true,
            ],
            [
                'name' => 'Lisa Permata',
                'company' => 'Kosmetik Alami',
                'content' => 'Stiker transparan untuk produk kosmetik kami hasilnya sangat bagus. Terlihat elegan dan modern. Terima kasih S-Desain!',
                'rating' => 5,
                'featured' => false,
            ],
            [
                'name' => 'Rahman Wijaya',
                'company' => 'Café Corner',
                'content' => 'Label untuk cup kopi dan kemasan makanan café kami sangat memuaskan. Desain menarik dan sesuai dengan konsep café modern.',
                'rating' => 5,
                'featured' => false,
            ],
        ];

        foreach ($testimonials as $testimonial) {
            Testimonial::create($testimonial);
        }

        // Create sample gallery items
        $galleryItems = [
            [
                'title' => 'Label Kemasan Roti Premium',
                'description' => 'Desain label untuk kemasan roti artisan dengan finishing matte yang elegan',
                'image_path' => 'gallery/bread-label.jpg',
                'category' => 'food_labels',
                'featured' => true,
            ],
            [
                'title' => 'Stiker Botol Minuman Segar',
                'description' => 'Label waterproof untuk botol minuman dengan desain fresh dan modern',
                'image_path' => 'gallery/drink-bottle.jpg',
                'category' => 'bottle_labels',
                'featured' => true,
            ],
            [
                'title' => 'Label Kemasan Snack',
                'description' => 'Packaging label untuk produk snack dengan warna-warna cerah dan menarik',
                'image_path' => 'gallery/snack-package.jpg',
                'category' => 'packaging_labels',
                'featured' => true,
            ],
            [
                'title' => 'Stiker Transparan Kosmetik',
                'description' => 'Label transparan dengan finishing glossy untuk produk skincare premium',
                'image_path' => 'gallery/cosmetic-label.jpg',
                'category' => 'custom',
                'featured' => true,
            ],
            [
                'title' => 'Label Coffee Cup',
                'description' => 'Custom label untuk cup kopi dengan branding café yang kuat',
                'image_path' => 'gallery/coffee-cup.jpg',
                'category' => 'food_labels',
                'featured' => true,
            ],
            [
                'title' => 'Packaging Label Organik',
                'description' => 'Label ramah lingkungan untuk produk organik dengan desain natural',
                'image_path' => 'gallery/organic-label.jpg',
                'category' => 'packaging_labels',
                'featured' => true,
            ],
        ];

        foreach ($galleryItems as $item) {
            GalleryItem::create($item);
        }

        // Create sample blog posts
        $blogPosts = [
            [
                'title' => '5 Tips Membuat Label Produk yang Menarik',
                'slug' => '5-tips-membuat-label-produk-yang-menarik',
                'excerpt' => 'Pelajari cara membuat label produk yang tidak hanya menarik secara visual, tetapi juga efektif dalam meningkatkan penjualan bisnis Anda.',
                'content' => '<h2>Mengapa Label Produk Penting?</h2><p>Label produk adalah wajah pertama yang dilihat konsumen. Desain yang menarik dapat meningkatkan daya tarik produk hingga 40%.</p><h3>1. Pilih Warna yang Tepat</h3><p>Warna memiliki psikologi tersendiri dalam marketing. Pilih warna yang sesuai dengan target market dan karakteristik produk Anda.</p><h3>2. Typography yang Mudah Dibaca</h3><p>Gunakan font yang jelas dan mudah dibaca. Hindari font yang terlalu dekoratif untuk informasi penting seperti nama produk.</p>',
                'published' => true,
                'published_at' => now()->subDays(5),
            ],
            [
                'title' => 'Panduan Lengkap Memilih Bahan Stiker',
                'slug' => 'panduan-lengkap-memilih-bahan-stiker',
                'excerpt' => 'Memilih bahan stiker yang tepat sangat penting untuk durabilitas dan tampilan produk. Simak panduan lengkapnya di sini.',
                'content' => '<h2>Jenis-jenis Bahan Stiker</h2><p>Ada berbagai jenis bahan stiker yang tersedia, masing-masing dengan kelebihan dan kekurangannya.</p><h3>Vinyl Standard</h3><p>Cocok untuk penggunaan indoor dengan durabilitas 1-2 tahun.</p><h3>Vinyl Premium</h3><p>Tahan cuaca dan UV, cocok untuk outdoor dengan durabilitas hingga 5 tahun.</p>',
                'published' => true,
                'published_at' => now()->subDays(10),
            ],
            [
                'title' => 'Tren Desain Packaging 2024',
                'slug' => 'tren-desain-packaging-2024',
                'excerpt' => 'Ikuti tren terbaru dalam desain packaging yang akan mendominasi tahun 2024. Dari minimalis hingga sustainable design.',
                'content' => '<h2>Tren Packaging 2024</h2><p>Tahun 2024 akan didominasi oleh desain yang sustainable dan minimalis.</p><h3>Sustainable Design</h3><p>Konsumen semakin peduli dengan lingkungan, sehingga desain ramah lingkungan menjadi prioritas.</p>',
                'published' => true,
                'published_at' => now()->subDays(15),
            ],
        ];

        foreach ($blogPosts as $post) {
            BlogPost::create($post);
        }
    }
}