<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Checkout extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'items',
        'total_amount',
        'payment_method',
        'payment_gateway_order_id',
        'status',
    ];

    protected $casts = [
        'items' => 'array', 
    ];
}
