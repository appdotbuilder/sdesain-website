<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GalleryController extends Controller
{
    /**
     * Display the gallery page.
     */
    public function index(Request $request)
    {
        $query = GalleryItem::query();

        if ($request->has('category') && $request->category !== 'all') {
            $query->where('category', $request->category);
        }

        $galleryItems = $query->latest()->paginate(12);

        $categories = [
            'all' => 'Semua',
            'food_labels' => 'Label Makanan',
            'bottle_labels' => 'Label Botol',
            'packaging_labels' => 'Label Kemasan',
            'custom' => 'Custom',
        ];

        return Inertia::render('gallery', [
            'galleryItems' => $galleryItems,
            'categories' => $categories,
            'currentCategory' => $request->get('category', 'all'),
        ]);
    }
}