<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Models\GalleryItem;
use App\Models\Testimonial;
use Inertia\Inertia;

class HomeController extends Controller
{
    /**
     * Display the home page.
     */
    public function index()
    {
        $featuredGallery = GalleryItem::featured()
            ->latest()
            ->take(6)
            ->get();

        $featuredTestimonials = Testimonial::featured()
            ->latest()
            ->take(3)
            ->get();

        $latestBlogPosts = BlogPost::published()
            ->latest('published_at')
            ->take(3)
            ->get();

        return Inertia::render('welcome', [
            'featuredGallery' => $featuredGallery,
            'featuredTestimonials' => $featuredTestimonials,
            'latestBlogPosts' => $latestBlogPosts,
        ]);
    }
}