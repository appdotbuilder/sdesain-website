<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Inertia\Inertia;

class TestimonialController extends Controller
{
    /**
     * Display the testimonials page.
     */
    public function index()
    {
        $testimonials = Testimonial::latest()
            ->paginate(12);

        return Inertia::render('testimonials', [
            'testimonials' => $testimonials,
        ]);
    }
}