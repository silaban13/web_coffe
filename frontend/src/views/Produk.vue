<script setup>
  import { ref, onMounted } from 'vue'
  import axios from 'axios'
  import Carousel from '@/components/Carousel.vue'
  import darkTerror from '@/assets/Dark Terror-2.jpeg'
  import cold from '@/assets/cold-beverages-2.jpeg'
  import refresh from '@/assets/refreshment-2.jpeg'
  import { useCartStore } from '@/store/cart'

  const cart = useCartStore()
      const productOne = {
      id: 1,
      name: 'Dark Terror',
      slug: 'dark-terror',
      image: darkTerror,
      description: [
      'Sensasi kopi hitam yang kuat dengan aroma fermentasi madu.',
      'Perpaduan bold taste dan warm finish yang memanjakan indra.'
    ],
    tag: 'Honey • Bold • Warm Finish'
  }

  const productTwo = {
    name: 'Merry Gloss',
    slug: 'merry-gloss',
    image: cold,
    description: [
      'Sensasiiii kopi hitam yang kuat dengan aroma fermentasi madu.',
      'Perpaduan bold taste dan warm finish yang memanjakan indra.'
    ],
    tag: 'Honey • Bold • Warm Finish'
  }

  const productTree = {
    name: 'The Lost Sheep',
    slug: 'lost-sheep',
    image: refresh,
    description: [
      'Sensasi kopi hitam yang kuat dengan aroma fermentasi madu.',
      'Perpaduan bold taste dan warm finish yang memanjakan indra.'
    ],
    tag: 'Honey • Bold • Warm Finish'
  }

  const products = ref([])
  const loading = ref(true)

  const formatPrice = (value) =>
  new Intl.NumberFormat('id-ID').format(value)

  const getProducts = async () => {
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
</script>

<template>
  <section class="py-24 bg-[#121212]"> <div class="max-w-7xl mx-auto px-6"> <Carousel /></div></section>
  <section id="products" class="bg-neutral-800 py-16 md:py-20 text-white">
    <h1 class="mb-10 font-inter text-white text-center font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-7xl ">Produk <span class="text-yellow-700">Unggulan</span></h1>
    <div class="mb-16 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div class="border border-white/20 p-6 lg:p-10 text-center group max-w-md mx-auto rounded-2xl">
        <div class="py-10 w-full overflow-hidden">
          <img :src="productOne.image" alt="" class="mx-auto h-72 sm:h-80 md:h-96 object-contain transition-transform duration-300 group-hover:scale-110" />
        </div>
        <h3 class="font-inter text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-700 mb-2"> {{ productOne.name }} </h3>
      </div>
      <div class="space-y-4 max-w-xl mx-auto md:text-left text-center">
        <h2 class="font-inter text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-700">{{ productOne.name }}</h2>
        <p class="uppercase tracking-[0.35em] text-[#b6895b] text-sm sm:text-base md:text-lg"> {{ productOne.tag }} </p>
        <p v-for="(text, i) in productOne.description" :key="i" class="font-inter text-lg sm:text-xl md:text-2xl leading-relaxed text-stone-200">{{ text }} </p>
        <RouterLink :to="`/produk/${productOne.slug}`" class="inline-block mt-4 sm:mt-6 px-6 sm:px-8 py-2 sm:py-3 border border-[#b6895b] text-[#b6895b] hover:bg-[#b6895b] hover:text-neutral-900 transition"> Lihat Penjelasan →</RouterLink>
      </div>
    </div>
    <div class="mb-16 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div class="border border-white/20 p-6 lg:p-10 text-center group max-w-md mx-auto rounded-2xl">
        <div class="py-10 w-full overflow-hidden">
          <img :src="productTwo.image" alt="" class="mx-auto h-72 sm:h-80 md:h-96 object-contain transition-transform duration-300 group-hover:scale-110" />
        </div>
        <h3 class="font-inter text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-700 mb-2">{{ productTwo.name }}</h3>
      </div>
      <div class="space-y-4 max-w-xl mx-auto md:text-left text-center">
        <h2 class="font-inter text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-700">{{ productTwo.name }}</h2>
        <p class="uppercase tracking-[0.35em] text-[#b6895b] text-sm sm:text-base md:text-lg">{{ productTwo.tag }} </p>
        <p v-for="(text, i) in productTwo.description" :key="i" class="font-inter text-lg sm:text-xl md:text-2xl leading-relaxed text-stone-200">{{ text }} </p>
        <RouterLink :to="`/produk/${productTwo.slug}`" class="inline-block mt-4 sm:mt-6 px-6 sm:px-8 py-2 sm:py-3 border border-[#b6895b] text-[#b6895b] hover:bg-[#b6895b] hover:text-neutral-900 transition"> Lihat Penjelasan → </RouterLink>
      </div>
    </div>
    <div class="mb-16 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div class="border border-white/20 p-6 lg:p-10 text-center group max-w-md mx-auto rounded-2xl">
        <div class="py-10 w-full overflow-hidden">
          <img :src="productTree.image" alt="" class="mx-auto h-72 sm:h-80 md:h-96 object-contain transition-transform duration-300 group-hover:scale-110" />
        </div>
        <h3 class="font-inter text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-700 mb-2">{{ productTree.name }}</h3>
      </div>
      <div class="space-y-4 max-w-xl mx-auto md:text-left text-center">
        <h2 class="font-inter text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-700">{{ productTree.name }}</h2>
        <p class="uppercase tracking-[0.35em] text-[#b6895b] text-sm sm:text-base md:text-lg">{{ productTree.tag }}</p>
        <p v-for="(text, i) in productTree.description" :key="i" class="font-inter text-lg sm:text-xl md:text-2xl leading-relaxed text-stone-200">{{ text }} </p>
        <RouterLink :to="`/produk/${productTree.slug}`" class="inline-block mt-4 sm:mt-6 px-6 sm:px-8 py-2 sm:py-3 border border-[#b6895b] text-[#b6895b] hover:bg-[#b6895b] hover:text-neutral-900 transition"> Lihat Penjelasan →</RouterLink>
      </div>
    </div>
    <h1 class="mb-10 font-inter text-white text-center font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-7xl ">Produk</h1>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div v-for="product in products" :key="product.id" class="bg-white rounded-2xl shadow hover:shadow-lg overflow-hidden flex flex-col">
          <img :src="`http://127.0.0.1:8000/storage/${product.image}`" class="h-48 w-full object-cover" alt="Gambar Product" />
          <div class="p-4 flex flex-col flex-grow justify-between">
            <div>
              <h3 class="font-bold text-lg text-gray-900 mb-1"> {{ product.name }} </h3>
              <p class="text-sm text-gray-600 line-clamp-2"> {{ product.description }} </p>
            </div>
            <div class="mt-4">
              <div class="flex gap-2 items-center mb-3">
                <span class="text-yellow-700 font-bold"> Rp {{ formatPrice(product.price) }}</span>
                <span v-if="product.old_price" class="line-through text-sm text-gray-400"> Rp {{ formatPrice(product.old_price) }} </span>
              </div>
              <button @click="cart.addToCart(product)" class="w-full bg-yellow-700 hover:bg-yellow-600 text-white py-2 rounded-xl font-semibold transition"> Beli </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>

</style>
