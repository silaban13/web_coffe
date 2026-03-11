<template>
  <div>
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div class="bg-white p-5 rounded-xl shadow">
        <p class="text-sm text-gray-500">Products</p>
        <h2 class="text-2xl font-bold">12</h2>
      </div>

      <div class="bg-white p-5 rounded-xl shadow">
        <p class="text-sm text-gray-500">Orders Today</p>
        <h2 class="text-2xl font-bold">5</h2>
      </div>

      <div class="bg-white p-5 rounded-xl shadow">
        <p class="text-sm text-gray-500">Total Orders</p>
        <h2 class="text-2xl font-bold">120</h2>
      </div>

      <div class="bg-white p-5 rounded-xl shadow">
        <p class="text-sm text-gray-500">Revenue</p>
        <h2 class="text-2xl font-bold">Rp 2.500.000</h2>
      </div>
    </div>

    <div class="mt-8 bg-white rounded-xl shadow">
      <div class="p-4 border-b font-bold">Recent Orders</div>

      <table class="w-full text-sm">
        <thead class="bg-gray-50 text-gray-600">
          <tr>
            <th class="p-3 text-left">Order ID</th>
            <th class="p-3 text-left">Customer</th>
            <th class="p-3 text-left">Total</th>
            <th class="p-3 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-t">
            <td class="p-3">#ORD-001</td>
            <td class="p-3">Dedi</td>
            <td class="p-3">Rp 50.000</td>
            <td class="p-3 text-green-600 font-medium">Paid</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
