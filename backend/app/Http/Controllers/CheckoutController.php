<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Checkout;
use Illuminate\Support\Facades\Auth;
use App\Models\Product;
use Illuminate\Support\Facades\DB;

class CheckoutController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'items' => 'required|array',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.qty' => 'required|integer|min:1',
        ]);

        return DB::transaction(function () use ($request) {
            $userId = Auth::id();

            $products = Product::whereIn(
                'id',
                collect($request->items)->pluck('product_id')
            )->lockForUpdate()->get()->keyBy('id');

            $total = 0;
            $validatedItems = [];

            foreach ($request->items as $item) {
                $product = $products[$item['product_id']];

                if ($product->stock < $item['qty']) {
                    throw new \Exception("Stok {$product->name} tidak cukup");
                }

                $subtotal = $product->price * $item['qty'];
                $total += $subtotal;

                $validatedItems[] = [
                    'product_id' => $product->id,
                    'name' => $product->name,
                    'price' => $product->price,
                    'qty' => $item['qty'],
                    'subtotal' => $subtotal,
                ];

                $product->decrement('stock', $item['qty']);
            }

            $checkout = Checkout::create([
                'user_id' => $userId,
                'items' => $validatedItems,
                'total_amount' => $total,
                'payment_method' => 'manual',
                'status' => 'pending',
            ]);

            return response()->json([
                'message' => 'Checkout berhasil dibuat',
                'checkout' => $checkout
            ], 201);
        });
    }
}

