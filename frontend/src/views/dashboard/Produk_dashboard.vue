<script setup>
  import { reactive, ref, onMounted } from 'vue'
  import axios from 'axios'

  const showForm = ref(false)
  const products = ref([])
  const loading = ref(true)
  const file = ref(null)
  const token = localStorage.getItem('token')
  const product = reactive({
    name: '',
    description: '',
    price: '',
    old_price: '',
    stock: 0
  })

  const formatPrice = (value) => {
    return new Intl.NumberFormat('id-ID').format(value)
  }

  const getProducts = async () => {
    loading.value = true
    try {
      const res = await axios.get('http://127.0.0.1:8000/api/products')
      products.value = res.data
    } catch (err) {
      console.error('Gagal ambil produk', err)
    } finally {
      loading.value = false
    }
  }

  onMounted(getProducts)
  const handleFileUpload = (e) => {
    file.value = e.target.files[0]
  }

 const editingId = ref(null) // default null

const editProduct = (p) => {
  product.name = p.name
  product.description = p.description
  product.price = p.price
  product.old_price = p.old_price
  product.stock = p.stock ?? 0
  file.value = null
  editingId.value = p.id
  showForm.value = true
}

const submitProduct = async () => {
  try {
    const formData = new FormData()
    formData.append('name', product.name)
    formData.append('description', product.description)
    formData.append('price', product.price)
    formData.append('old_price', product.old_price)
    formData.append('stock', product.stock)
    if (file.value) formData.append('image', file.value)

    if (editingId.value) {
      // Edit produk
      await axios.post(`http://127.0.0.1:8000/api/products/${editingId.value}?_method=PUT`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      alert('Produk berhasil diupdate')
    } else {
      // Tambah produk
      await axios.post('http://127.0.0.1:8000/api/products', formData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      alert('Produk berhasil ditambahkan')
    }

    // Reset form
    Object.keys(product).forEach(k => product[k] = k === 'stock' ? 0 : '')
    file.value = null
    showForm.value = false
    editingId.value = null
    await getProducts()
  } catch (err) {
    console.error(err)
    alert('Gagal menyimpan produk')
  }
}

const deleteProduct = async (id) => {
  if (!confirm('Yakin mau hapus produk ini?')) return

  try {
    await axios.delete(`http://127.0.0.1:8000/api/products/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json'
      }
    })

    alert('Produk berhasil dihapus')
    await getProducts()
  } catch (err) {
    console.error(err)
    alert('Gagal menghapus produk')
  }
}





</script>

<template>
  <div class="space-y-4 relative">
    <div class="flex justify-between items-center">
      <h2 class="text-2xl font-bold">Products</h2>
      <button @click="showForm = true" class="bg-yellow-700 hover:bg-yellow-600 text-white px-4 py-2 rounded-xl font-semibold"> + Tambah Produk</button>
    </div>
    <div v-if="showForm" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <form @submit.prevent="submitProduct" class="bg-white w-full max-w-xl p-6 rounded-xl shadow space-y-4">
        <h3 class="text-lg font-bold">Tambah Produk</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input v-model="product.name" placeholder="Nama produk" class="input" required />
          <input v-model="product.price" type="number" placeholder="Harga" class="input" required />
          <input v-model="product.old_price" type="number" placeholder="Harga lama" class="input" />
          <input v-model="product.stock" type="number" placeholder="Stok" class="input" required />
          <input type="file" @change="handleFileUpload" class="input" />
        </div>
        <textarea v-model="product.description" placeholder="Deskripsi" class="input w-full"></textarea>
        <div class="flex justify-end gap-3">
          <button type="button" @click="showForm = false" class="btn-secondary"> Batal</button>
          <button type="submit" class="btn-primary"> Simpan </button>
        </div>
      </form>
    </div>
    <table class="w-full border mt-4">
      <thead class="bg-gray-100">
        <tr>
          <th class="p-2 border">No</th>
          <th class="p-2 border">Nama</th>
          <th class="p-2 border">Harga Lama</th>
          <th class="p-2 border">Harga</th>
          <th class="p-2 border">Gambar</th>
          <th class="p-2 border">Stok</th>
          <th class="p-2 border">Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(p, i) in products" :key="p.id">
          <td class="p-2 border text-center">{{ i + 1 }}</td>
          <td class="p-2 border">{{ p.name }}</td>
          <td class="p-2 border"> Rp {{ formatPrice(p.old_price) }}</td>
          <td class="p-2 border"> Rp {{ formatPrice(p.price) }}</td>
          <td class="p-2 border text-center">
            <img :src="`http://127.0.0.1:8000/storage/${p.image}`" alt="product" class="w-16 h-16 object-cover rounded mx-auto"/>
          </td>
          <td class="p-2 border text-center"> {{ p.stock ?? '-' }} </td>
          <td class="p-2 border space-x-2 text-center">

            <button  @click="editProduct(p)"  class="text-blue-600 hover:underline"> Edit</button>
            <button  @click="deleteProduct(p.id)"  class="text-red-600 hover:underline"> Hapus </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<style scoped>

</style>





