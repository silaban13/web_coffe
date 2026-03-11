<script setup>
import { ref } from 'vue'

const payments = ref([
  {
    id: 1,
    order_id: 'ORD-001',
    gateway: 'Midtrans',
    status: 'paid',
    payload: '{ "transaction_status": "settlement", "gross_amount": "50000" }'
  },
  {
    id: 2,
    order_id: 'ORD-002',
    gateway: 'Xendit',
    status: 'pending',
    payload: '{ "status": "PENDING", "amount": 75000 }'
  }
])

const showPayload = ref(false)
const selectedPayload = ref('')

const openPayload = (payload) => {
  selectedPayload.value = payload
  showPayload.value = true
}

const statusClass = (status) => {
  return {
    paid: 'bg-green-100 text-green-700',
    pending: 'bg-yellow-100 text-yellow-700',
    failed: 'bg-red-100 text-red-700',
  }[status]
}
</script>
<template>
  <div>
    <h2 class="text-xl font-bold mb-4">Payment Logs</h2>
    <div class="bg-white rounded-xl shadow overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 text-gray-600">
          <tr>
            <th class="p-3 text-left">Order ID</th>
            <th class="p-3 text-left">Gateway</th>
            <th class="p-3 text-left">Status</th>
            <th class="p-3 text-left">Payload</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="payment in payments" :key="payment.id" class="border-t hover:bg-gray-50">
            <td class="p-3 font-medium"> #{{ payment.order_id }} </td>
            <td class="p-3"> {{ payment.gateway }} </td>
            <td class="p-3">
              <span class="px-2 py-1 rounded text-xs font-semibold" :class="statusClass(payment.status)" > {{ payment.status }}</span>
            </td>
            <td class="p-3">
              <button @click="openPayload(payment.payload)" class="text-indigo-600 hover:underline text-xs" >
                View Payload
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-if="showPayload" class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div class="bg-white w-full max-w-2xl rounded-xl p-4">
        <h3 class="font-bold mb-2">Payment Payload</h3>
        <pre class="bg-gray-100 p-3 rounded text-xs overflow-auto max-h-80">{{ selectedPayload }} </pre>
        <button @click="showPayload = false" class="mt-4 px-4 py-2 bg-gray-800 text-white rounded" > Close</button>
      </div>
    </div>
  </div>
</template>

