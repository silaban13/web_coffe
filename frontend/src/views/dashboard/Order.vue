<template>
  <div>
    <h2 class="text-2xl font-bold mb-6">Orders</h2>

    <div class="bg-white rounded-xl shadow overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 text-gray-600">
          <tr>
            <th class="p-3 text-left">Order ID</th>
            <th class="p-3 text-left">User</th>
            <th class="p-3 text-left">Total</th>
            <th class="p-3 text-left">Payment</th>
            <th class="p-3 text-left">Status</th>
            <th class="p-3 text-left">Action</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="order in orders"
            :key="order.id"
            class="border-t"
          >
            <td class="p-3 font-medium">
              {{ order.transaction_id }}
            </td>

            <td class="p-3">
              User #{{ order.user_id }}
            </td>

            <td class="p-3 font-semibold">
              Rp {{ format(order.total) }}
            </td>

            <td class="p-3">
              {{ order.payment_method }}
            </td>

            <td class="p-3">
              <span
                :class="statusClass(order.status)"
                class="px-2 py-1 rounded-full text-xs font-semibold"
              >
                {{ order.status }}
              </span>
            </td>

            <td class="p-3">
              <RouterLink
                :to="`/dashboard/orders/${order.id}`"
                class="text-indigo-600 hover:underline text-sm"
              >
                Detail
              </RouterLink>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const orders = ref([
  {
    id: 1,
    user_id: 3,
    total: 80000,
    status: 'paid',
    payment_method: 'midtrans',
    transaction_id: 'TRX-001'
  },
  {
    id: 2,
    user_id: 4,
    total: 50000,
    status: 'pending',
    payment_method: 'transfer',
    transaction_id: 'TRX-002'
  }
])

const format = (n) =>
  new Intl.NumberFormat('id-ID').format(n)

const statusClass = (status) => {
  if (status === 'paid') return 'bg-green-100 text-green-700'
  if (status === 'pending') return 'bg-yellow-100 text-yellow-700'
  if (status === 'failed') return 'bg-red-100 text-red-700'
  return 'bg-gray-100 text-gray-700'
}
</script>
