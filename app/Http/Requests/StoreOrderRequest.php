<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreOrderRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'customer_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:20',
            'product_type' => 'required|in:food_labels,bottle_labels,packaging_labels,custom',
            'size' => 'required|string|max:50',
            'material' => 'required|in:standard,premium',
            'finish' => 'required|in:glossy,matte,transparent',
            'quantity' => 'required|integer|min:1|max:10000',
            'design_file' => 'nullable|file|mimes:jpeg,jpg,png,pdf,ai,psd|max:10240',
            'notes' => 'nullable|string|max:1000',
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'customer_name.required' => 'Nama pelanggan wajib diisi.',
            'email.required' => 'Email wajib diisi.',
            'email.email' => 'Format email tidak valid.',
            'phone.required' => 'Nomor telepon wajib diisi.',
            'product_type.required' => 'Jenis produk wajib dipilih.',
            'product_type.in' => 'Jenis produk tidak valid.',
            'size.required' => 'Ukuran wajib diisi.',
            'material.required' => 'Jenis bahan wajib dipilih.',
            'material.in' => 'Jenis bahan tidak valid.',
            'finish.required' => 'Jenis finishing wajib dipilih.',
            'finish.in' => 'Jenis finishing tidak valid.',
            'quantity.required' => 'Jumlah pesanan wajib diisi.',
            'quantity.integer' => 'Jumlah pesanan harus berupa angka.',
            'quantity.min' => 'Jumlah pesanan minimal 1.',
            'quantity.max' => 'Jumlah pesanan maksimal 10.000.',
            'design_file.mimes' => 'File desain harus berformat: JPEG, JPG, PNG, PDF, AI, atau PSD.',
            'design_file.max' => 'Ukuran file desain maksimal 10MB.',
        ];
    }
}