<script setup>
  import logo from '@/assets/Logo Himar Coffee.png'
  import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/vue";
  import { MagnifyingGlassIcon, ShoppingCartIcon, } from "@heroicons/vue/24/outline";
  import { RouterLink, RouterView } from 'vue-router';
  import { ref, onMounted, onUnmounted, watch } from "vue"
  import { useCartStore } from '@/store/cart'

  const cart = useCartStore()
  const showCart = ref(false)

  const navigation = [
    { name: "Beranda", href: "/" },
    { name: "Produk", href: "/produk" },
    { name: "Promo", href: "/promo" },
    { name: "Partnership", href: "/info-kemitraan-kerjasama" },
    { name: "Event", href: "/event" },
    { name: "Kontak", href: "/kontak" },
  ];

  const showSearch = ref(false)
  const isOpen = ref(false);
  const handleScroll = () => {
    if (isOpen.value) {
      isOpen.value = false
    }
  }

  onMounted(() => {
    document.addEventListener("scroll", handleScroll, true)
    document.addEventListener("wheel", handleScroll)
    document.addEventListener("touchmove", handleScroll)
  })

  onUnmounted(() => {
    document.removeEventListener("scroll", handleScroll, true)
    document.removeEventListener("wheel", handleScroll)
    document.removeEventListener("touchmove", handleScroll)
  })

  watch(isOpen, (val) => {
    document.body.style.overflow = val ? "hidden" : ""
  })  

  const checkout = () => {
    console.log(cart.items)
    alert('Checkout clicked')
  }

</script>

<template>
  <Disclosure as="nav" class="fixed w-full bg-gray-900 z-50" v-slot="{ open }">
    <div class="mx-auto max-w-10xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-24 items-center justify-between">
        <div class="flex h-24 items-center">
          <div class="flex items-center pr-[clamp(170px,60vw,400px)] sm:pr-0 ">
            <img :src="logo" alt="coffee icon" class="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain"/>
            <h1 class="font-sans text-white font-bold tracking-widest text-xl sm:text-2xl md:text-3xl lg:text-4xl">HIMAR</h1>
          </div>
          <div class="hidden sm:flex items-center gap-x-4 ml-auto"></div>
          <DisclosureButton class="sm:hidden ml-auto z-[60] w-10 h-10 flex flex-col justify-center items-center gap-1.5">
            <span class="block h-[2px] w-6 bg-white transition-all duration-300" :class="open ? 'rotate-45 translate-y-[6px]' : ''"></span>
            <span class="block h-[2px] w-6 bg-white transition-all duration-300" :class="open ? 'opacity-0' : ''" ></span>
            <span class="block h-[2px] w-6 bg-white transition-all duration-300" :class="open ? '-rotate-45 -translate-y-[6px]' : ''"></span>
          </DisclosureButton>
        </div>
        <div class="font-medium hidden sm:flex flex-wrap items-center gap-x-4 gap-y-3 ml-auto">
          <RouterLink v-for="item in navigation" :key="item.name" :to="item.href" class="group nav-link text-white text-sm md:text-base lg:text-lg relative transition-all duration-200" > {{ item.name }}
            <span class="absolute left-0 -bottom-1 block w-full h-px bg-[#b6895b]/80 scale-x-0 origin-left opacity-0 transition-all duration-500  group-hover:scale-x-100 group-hover:opacity-100"></span>
          </RouterLink>
          <RouterLink to="/register" class="text-white text-sm md:text-base border border-[#b6895b] px-4 py-1 rounded hover:bg-[#b6895b] transition"> Daftar</RouterLink>
          <RouterLink to="/login" class="text-white text-sm md:text-base border border-[#b6895b] px-4 py-1 rounded hover:bg-[#b6895b] transition">Login</RouterLink>
          <button @click="showSearch = !showSearch" class="transition">
            <MagnifyingGlassIcon class="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </button>
          <button @click="showCart = !showCart" class="relative transition">
            <ShoppingCartIcon class="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            <span class="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1"> 2 </span>
          </button>
        </div>
        <Transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 translate-x-full" enter-to-class="opacity-100 translate-x-0" leave-active-class="transition duration-200 ease-in" leave-from-class="opacity-100 translate-x-0" leave-to-class="opacity-0 translate-x-full">
          <div v-if="isOpen" class="fixed inset-0 z-50">
            <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="isOpen = false"></div>
            <aside class="absolute right-0 top-0 h-full w-72 bg-[#1f1f1f] p-6 space-y-6">
              <button @click="isOpen = false" class="text-white text-2xl">✕</button>
              <RouterLink v-for="item in navigation" :key="item.name" :to="item.href" class="block text-white text-lg" @click="isOpen = false">{{ item.name }}</RouterLink>
            </aside>
          </div>
        </Transition>
      </div>
    </div>
    <transition name="slide-left">
      <DisclosurePanel v-if="open" class="fixed inset-y-0 left-0 w-64 bg-gray-800 p-6 sm:hidden z-40 shadow-lg">
        <div class="space-y-4 mt-10">
          <RouterLink v-for="item in navigation" :key="item.name" :to="item.href" class="block px-3 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded"> {{ item.name }} </RouterLink>
          <RouterLink  to="/register" class="block px-3 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded">  Daftar </RouterLink>
          <RouterLink to="/login" class="block px-3 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded"> Login</RouterLink>
          <button @click="showSearch = !showSearch" class="hover:text-indigo-600 transition" ><MagnifyingGlassIcon class="w-6 h-6 text-white" /></button>
        </div>
      </DisclosurePanel>
    </transition>
  </Disclosure>

  <button @click="showCart = true ; console.log('cart:', cart.items)" class="relative" >
    <ShoppingCartIcon class="w-6 h-6 text-white" />
    <span v-if="cart.totalQty > 0" class="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1"  > {{ cart.totalQty }} </span>
  </button>
  <div v-if="showCart" class="fixed inset-0 bg-black/50 z-50">
    <div class="absolute right-0 top-0 h-full w-96 bg-white p-4">
      <h3 class="font-bold text-lg mb-4">Keranjang</h3>
      <div v-for="item in cart.items" :key="item.id" class="flex gap-3 mb-3">
        <img :src="`http://127.0.0.1:8000/storage/${item.image}`" class="w-16 h-16 object-cover" alt="Gambar Product" />
        <div class="flex-1">
          <p class="font-semibold">{{ item.name }}</p>
          <p>Rp {{ item.price }} × {{ item.qty }}</p>
        </div>
      </div>
      <div class="mt-4 font-bold"> Total: Rp {{ cart.totalPrice }} </div>

      <!-- <button class="mt-4 w-full bg-yellow-700 text-white py-2 rounded" @click="checkout"> Checkout</button> -->

      <button :disabled="cart.loading" @click="cart.checkout()"  class="mt-4 w-full bg-yellow-700 text-white py-2 rounded">  {{ cart.loading ? 'Processing...' : 'Checkout' }}</button>
      <button class="mt-2 w-full border py-2 rounded" @click="showCart = false"> Tutup </button>
    </div>
  </div>

  <div class="pt-16">
    <RouterView />
  </div>
</template>
<style scoped>
  
  .nav-link:hover .underline-effect {
    transform: scaleX(0.5);
  }

  .slide-left-enter-active,
  .slide-left-leave-active {
    transition: transform 0.8s ease;
  }

  .slide-left-enter-from,
  .slide-left-leave-to {
    transform: translateX(-100%);
  }

  .offcanvas-enter-active,
  .offcanvas-leave-active {
    transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .offcanvas-enter-from,
  .offcanvas-leave-to {
    opacity: 0;
  }

  .offcanvas-enter-active aside,
  .offcanvas-leave-active aside {
    transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .offcanvas-enter-from aside,
  .offcanvas-leave-to aside {
    transform: translateX(110%);
  }

</style>
