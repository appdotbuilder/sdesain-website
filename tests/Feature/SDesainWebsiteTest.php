<?php

namespace Tests\Feature;

use App\Models\BlogPost;
use App\Models\GalleryItem;
use App\Models\Order;
use App\Models\Testimonial;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class SDesainWebsiteTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_page_loads_successfully(): void
    {
        // Create some test data
        $testimonials = Testimonial::factory()->featured()->count(3)->create();
        $galleryItems = GalleryItem::factory()->featured()->count(6)->create();
        $blogPosts = BlogPost::factory()->count(3)->create();

        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('welcome')
                ->has('featuredTestimonials', 3)
                ->has('featuredGallery', 6)
                ->has('latestBlogPosts', 3)
        );
    }

    public function test_order_form_displays_correctly(): void
    {
        $response = $this->get('/order');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('order-form')
        );
    }

    public function test_order_can_be_submitted(): void
    {
        Storage::fake('public');

        $file = UploadedFile::fake()->image('design.jpg');

        $orderData = [
            'customer_name' => 'John Doe',
            'email' => 'john@example.com',
            'phone' => '08123456789',
            'product_type' => 'food_labels',
            'size' => '5x5cm',
            'material' => 'premium',
            'finish' => 'glossy',
            'quantity' => 100,
            'design_file' => $file,
            'notes' => 'Please make it colorful',
        ];

        $response = $this->post('/order', $orderData);

        $this->assertDatabaseHas('orders', [
            'customer_name' => 'John Doe',
            'email' => 'john@example.com',
            'product_type' => 'food_labels',
            'quantity' => 100,
        ]);

        $order = Order::where('email', 'john@example.com')->first();
        $response->assertRedirect("/order/{$order->id}");

        // Check that the order includes a design file path
        $this->assertNotNull($order->design_file);
    }

    public function test_gallery_page_displays_items(): void
    {
        GalleryItem::factory()->count(10)->create();

        $response = $this->get('/gallery');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('gallery')
                ->has('galleryItems.data', 10)
        );
    }

    public function test_gallery_can_be_filtered_by_category(): void
    {
        GalleryItem::factory()->create(['category' => 'food_labels']);
        GalleryItem::factory()->create(['category' => 'bottle_labels']);
        GalleryItem::factory()->create(['category' => 'food_labels']);

        $response = $this->get('/gallery?category=food_labels');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('gallery')
                ->has('galleryItems.data', 2)
                ->where('currentCategory', 'food_labels')
        );
    }

    public function test_testimonials_page_displays_testimonials(): void
    {
        Testimonial::factory()->count(8)->create();

        $response = $this->get('/testimonials');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('testimonials')
                ->has('testimonials.data', 8)
        );
    }

    public function test_blog_index_displays_published_posts(): void
    {
        BlogPost::factory()->count(5)->create(['published' => true]);
        BlogPost::factory()->count(3)->create(['published' => false]);

        $response = $this->get('/blog');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('blog/index')
                ->has('posts.data', 5)
        );
    }

    public function test_products_page_displays_correctly(): void
    {
        $response = $this->get('/products');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('products-services')
        );
    }

    public function test_faq_page_displays_correctly(): void
    {
        $response = $this->get('/faq');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('faq')
        );
    }

    public function test_order_form_validation(): void
    {
        $response = $this->post('/order', []);

        $response->assertSessionHasErrors([
            'customer_name',
            'email',
            'phone',
            'product_type',
            'size',
            'material',
            'finish',
            'quantity',
        ]);
    }

    public function test_order_show_page_displays_order_details(): void
    {
        $order = Order::factory()->create();

        $response = $this->get("/order/{$order->id}");

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('order-success')
                ->has('order')
                ->where('order.id', $order->id)
        );
    }
}