<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreOrderRequest;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    /**
     * Show the order form.
     */
    public function create()
    {
        return Inertia::render('order-form');
    }

    /**
     * Store a new order.
     */
    public function store(StoreOrderRequest $request)
    {
        $data = $request->validated();

        // Handle file upload if present
        if ($request->hasFile('design_file')) {
            $file = $request->file('design_file');
            $filename = time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('designs', $filename, 'public');
            $data['design_file'] = $path;
        }

        $order = Order::create($data);

        return redirect()->route('order.show', $order)
            ->with('success', 'Pesanan Anda berhasil dikirim! Kami akan segera menghubungi Anda.');
    }

    /**
     * Display the specified order.
     */
    public function show(Order $order)
    {
        return Inertia::render('order-success', [
            'order' => $order,
        ]);
    }
}