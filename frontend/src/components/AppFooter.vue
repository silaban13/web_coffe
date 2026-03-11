<script setup>
  import { ref } from 'vue';

  const currentYear = ref(new Date().getFullYear());
  const products = [
    { name: 'Dark Terror', icon: '☕' },
    { name: 'Merry Gloss', icon: '🍵' },
    { name: 'The Lost Sheep', icon: '🧋' }
  ];
  const menuItems = [
    { name: 'Beranda', path: '/' },
    { name: 'Produk', path: '/produk' },
    { name: 'Promo', path: '/promo' },
    { name: 'Partnership', path: '/info-kemitraan-kerjasama' },
    { name: 'Event', path: '/event' },
    { name: 'Kontak', path: '/kontak' }
  ];

  const socialLinks = [
    { icon: 'fa-whatsapp', url: '#', color: '#25D366' },
    { icon: 'fa-instagram', url: 'https://www.instagram.com/himarcoffee/', color: '#E4405F' },
    { icon: 'fa-facebook', url: '#', color: '#1877F2' },
    { icon: 'fa-x-twitter', url: '#', color: '#000000' },
    { icon: 'fa-tiktok', url: 'https://www.tiktok.com/@himarcoffee?_t=ZS-8vWNU9ERdZA&_r=1', color: '#000000' },
    { icon: 'fa-youtube', url: 'https://youtube.com/@himarcoffee?si=c6i7Q68vDUnr02Zx', color: '#FF0000' }
  ];
  
</script>

<template>
  <footer class="relative bg-gradient-to-br bg-yellow-800/60 text-white overflow-hidden">
    <div class="absolute inset-0 opacity-10">
      <div class="absolute top-10 left-10 w-64 h-64 bg-yellow-400 rounded-full blur-3xl"></div>
      <div class="absolute bottom-10 right-10 w-96 h-96 bg-yellow-800/60 rounded-full blur-3xl"></div>
    </div>
    <div class="relative z-10 max-w-7xl mx-auto px-6 py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div class="space-y-6">
          <div class="transform hover:scale-105 transition-transform duration-300">
            <div class="flex items-center space-x-3 mb-4">
              <div class="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/20 shadow-lg">
                <img src="https://img.icons8.com/ios/50/ffffff/coffee.png" class="w-10 h-10" alt="Coffee Icon" />
              </div>
              <div>
                <h1 class="text-3xl font-bold italic tracking-tight"> HIMAR </h1>
                <div class="h-1 w-20 bg-gradient-to-r from-yellow-400 to-amber-600 rounded-full mt-1"></div>
              </div>
            </div>
          </div>
          <p class="text-sm text-gray-200 leading-relaxed"> Menyajikan pengalaman kopi terbaik dengan biji pilihan berkualitas premium dari seluruh nusantara.</p>
          <p class="text-xs text-gray-300"> © {{ currentYear }} himarcoffee.id <span class="text-yellow-400">ALL RIGHTS RESERVED</span> </p>
        </div>
        <div>
          <h3 class="text-2xl font-bold mb-6 relative inline-block"> Products <span class="absolute -bottom-2 left-0 w-12 h-1 bg-yellow-400 rounded-full"></span></h3>
          <ul class="space-y-3">
            <li v-for="product in products" :key="product.name" class="group">
              <a href="#" class="flex items-center space-x-3 text-gray-100 hover:text-yellow-400 transition-all duration-300 transform hover:translate-x-2">
                <span class="text-2xl group-hover:scale-110 transition-transform">{{ product.icon }}</span>
                <span class="text-lg font-medium">{{ product.name }}</span>
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 class="text-2xl font-bold mb-6 relative inline-block"> Informations <span class="absolute -bottom-2 left-0 w-12 h-1 bg-yellow-400 rounded-full"></span></h3>
          <ul class="space-y-3">
            <li v-for="item in menuItems" :key="item.path">
              <RouterLink :to="item.path" class="text-gray-100 hover:text-yellow-400 transition-all duration-300 text-lg font-medium inline-block hover:translate-x-2 transform">
                <i class="fa-solid fa-chevron-right text-xs mr-2 opacity-50"></i>
                {{ item.name }}
              </RouterLink>
            </li>
          </ul>
        </div>
        <div>
          <h3 class="text-2xl font-bold mb-6 relative inline-block"> Contact Us <span class="absolute -bottom-2 left-0 w-12 h-1 bg-yellow-400 rounded-full"></span></h3> 
          <div class="space-y-4 mb-6">
            <a href="mailto:customercare@himarcoffee.id" class="flex items-center space-x-3 text-gray-100 hover:text-yellow-400 transition-colors group">
              <i class="fa-solid fa-envelope text-xl group-hover:scale-110 transition-transform"></i>
              <span class="text-sm font-medium">customercare@himarcoffee.id</span>
            </a>
          </div>
          <p class="text-sm text-gray-300 mb-4 font-semibold">Follow us on social media:</p>
          <div class="flex flex-wrap gap-3">
            <a v-for="social in socialLinks" :key="social.icon" :href="social.url" target="_blank" rel="noopener noreferrer" class="group relative w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20 hover:border-yellow-400 transition-all duration-300 hover:scale-110 hover:shadow-lg overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-yellow-400/0 group-hover:from-yellow-400/20 group-hover:to-amber-600/20 transition-all duration-300"></div>
              <i :class="`fa-brands ${social.icon} text-xl relative z-10 group-hover:text-yellow-400 transition-colors`"></i>
            </a>
          </div>
        </div>
      </div>
      <div class="pt-8 border-t border-white/60">
        <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div class="flex items-center space-x-2 text-sm text-gray-900">
            <i class="fa-solid fa-heart text-red-500 animate-pulse"></i>
            <span>Made with love for coffee enthusiasts</span>
          </div>
          <div class="flex items-center space-x-6 text-sm text-gray-900">
            <a href="#" class="hover:text-yellow-400 transition-colors">Privacy Policy</a>
            <span class="text-black">•</span>
            <a href="#" class="hover:text-yellow-400 transition-colors">Terms of Service</a>
            <span class="text-black">•</span>
            <a href="#" class="hover:text-yellow-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </div>
    <div class="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600"></div>
  </footer>
</template>

<style scoped>

  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  .group:hover .fa-chevron-right {
    animation: float 1s ease-in-out infinite;
  }

</style>