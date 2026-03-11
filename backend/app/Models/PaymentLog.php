<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PaymentLog extends Model
{
    use HasFactory;

    protected $table = 'payment_logs';

    protected $fillable = [
        'order_id',
        'gateway',
        'status',
        'payload',
    ];

    // casting JSON
    protected $casts = [
        'payload' => 'array',
    ];

    // relasi ke order
    public function order()
    {
        return $this->belongsTo(Order::class);
    }
}
