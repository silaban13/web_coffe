<template>
  <div>
    <h2 class="text-xl font-bold mb-4">
      Order Items – Order #{{ orderId }}
    </h2>

    <div class="bg-white rounded-xl shadow overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 text-gray-600">
          <tr>
            <th class="p-3 text-left">Product</th>
            <th class="p-3 text-left">Qty</th>
            <th class="p-3 text-left">Price</th>
            <th class="p-3 text-left">Subtotal</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="item in items"
            :key="item.id"
            class="border-t"
          >
            <td class="p-3 font-medium">
              {{ item.product_name }}
            </td>

            <td class="p-3">
              {{ item.quantity }}
            </td>

            <td class="p-3">
              Rp {{ format(item.price) }}
            </td>

            <td class="p-3 font-semibold">
              Rp {{ format(item.quantity * item.price) }}
            </td>
          </tr>
        </tbody>

        <tfoot class="bg-gray-100">
          <tr>
            <td colspan="3" class="p-3 text-right font-bold">
              Total
            </td>
            <td class="p-3 font-bold">
              Rp {{ format(total) }}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const orderId = route.params.id

const items = ref([
  {
    id: 1,
    order_id: orderId,
    product_id: 10,
    product_name: 'Kopi Arabika',
    quantity: 2,
    price: 25000,
  },
  {
    id: 2,
    order_id: orderId,
    product_id: 12,
    product_name: 'Kopi Robusta',
    quantity: 1,
    price: 30000,
  }
])

const total = computed(() =>
  items.value.reduce((sum, i) => sum + i.quantity * i.price, 0)
)

const format = (n) =>
  new Intl.NumberFormat('id-ID').format(n)
</script>
