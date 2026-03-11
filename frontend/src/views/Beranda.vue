<script setup>
  import logo from '@/assets/Logo Himar Coffee.png'
  import keunikan_kami from '@/assets/proses & keunikan kami.jpeg'
  import tugas from '@/assets/himar-tugas.jpeg'
</script>
<template>
  <div class="relative w-full h-screen md:aspect-[16/9] md:h-auto">
    <video class="absolute inset-0 w-full h-full object-cover" autoplay muted loop playsinline >
      <source src="/video/video-himar-coffee.mp4" type="video/mp4" />
    </video>
    <div class="absolute inset-0 flex flex-col items-center justify-center text-white bg-black/10 px-4 text-center">
      <div class="max-w-3xl space-y-4">
        <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold"> HIMAR COFFEE</h1>
        <p class="text-lg sm:text-xl md:text-2xl mt-4 opacity-90"> HIMAR COFFEE — Crafting Your Perfect Cup, Every Day. </p>
        <div data-aos="fade-up" data-aos-delay="400" class="pt-2">
          <button class="bg-gradient-to-r from-primary to-secondary border-2 border-primary rounded-full px-6 py-3 text-base sm:text-lg font-semibold text-white shadow-lg shadow-black/30 transition-all duration-200 hover:scale-105 hover:shadow-amber-500/30 active:scale-95">
            <router-link to="/produk"> Lihat Menu Kami</router-link>
          </button>
        </div>
      </div>
    </div>
  </div>
  <div class="min-h-screen bg-neutral-800 text-white  py-24 sm:py-32">
    <div class="hidden sm:absolute sm:-top-10 sm:right-1/2 sm:-z-10 sm:mr-10 sm:block sm:transform-gpu sm:blur-3xl" aria-hidden="true">
      <div class="aspect-1097/845 w-274.25 bg-linear-to-tr from-[#ff4694] to-[#776fff] opacity-20" style="clip-path: polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"></div>
    </div>
    <div class="absolute -top-52 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl sm:-top-112 sm:ml-16 sm:translate-x-0" aria-hidden="true">
      <div class="aspect-1097/845 w-274.25 bg-linear-to-tr from-[#ff4694] to-[#776fff] opacity-20" style="clip-path: polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"></div>
    </div>
    <div class="mx-auto max-w-7xl px-6 lg:px-8">
      <div class="mx-auto max-w-7xl px-6 lg:px-8">
        <div class="grid grid-cols-1 place-items-center mb-24">
          <h2 class="font-inter text-white text-center font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-7xl"> Tentang <span class="text-yellow-700 font-bold">Kami</span> </h2>
        </div>
      </div>
      <section class="mt-24 max-w-7xl mx-auto px-6 lg:px-8 mb-24 overflow-hidden">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div class="overflow-hidden">
            <img :src="logo" alt="Filosofi Kopi" class="w-full md:max-w-sm lg:max-w-md mx-auto rounded-2xl shadow-lg object-cover" data-aos="fade-right" data-aos-duration="1400" data-aos-delay="150" />
          </div>
          <div class="overflow-hidden">
            <div class="space-y-4 max-w-xl mx-auto md:text-left text-center" data-aos="fade-left" data-aos-delay="300">
              <h2 class="font-inter font-bold text-yellow-700 text-3xl sm:text-4xl md:text-5xl lg:text-6xl"> Filosofi Himar Coffee</h2>
              <p class="font-inter text-lg sm:text-xl md:text-2xl leading-relaxed text-stone-200"> Kopi bagi kami adalah anugerah.</p>
              <p class="font-inter text-lg sm:text-xl md:text-2xl leading-relaxed text-stone-200"> Minuman yang sederhana tetapi mampu mengiringi suasana apa pun — bekerja, beristirahat, hingga berbagi cerita.</p>
              <p class="font-inter text-lg sm:text-xl md:text-2xl leading-relaxed text-stone-200"> Himar lahir dari keinginan untuk menghadirkan energi baru dalam setiap seruputnya.</p>
            </div>
          </div>
        </div>
      </section>
      <section class="max-w-7xl mx-auto px-6 lg:px-8 mb-24 overflow-hidden">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div class="order-2 md:order-1 overflow-hidden">
            <div class="space-y-4 max-w-xl mx-auto md:text-left text-center" data-aos="fade-right" data-aos-delay="300">
              <h2 class="font-inter font-bold text-yellow-700 text-3xl sm:text-4xl md:text-5xl lg:text-6xl"> Our Process & Uniqueness</h2>
              <p class="font-inter text-lg sm:text-xl md:text-2xl leading-relaxed text-stone-200"> Setiap botol Himar memiliki karakter unik. </p>
              <p class="font-inter text-lg sm:text-xl md:text-2xl leading-relaxed text-stone-200"> Melalui proses fermentasi buah-buahan yang diuji secara konsisten, kopi Himar memberikan aroma dan sensasi berbeda pada setiap tegukan. </p>
              <p class="font-inter text-lg sm:text-xl md:text-2xl leading-relaxed text-stone-200"> Disajikan dengan botol kaca berdesain premium, Himar menghadirkan pengalaman menikmati kopi yang lebih personal dan berkesan.</p>
            </div>
          </div>
          <div class="order-1 md:order-2 overflow-hidden">
            <img :src="keunikan_kami" alt="Proses Kopi" class="w-full rounded-2xl shadow-lg object-cover" data-aos="fade-left" data-aos-duration="1400" data-aos-delay="150" />
          </div>
        </div>
      </section>
    </div>
  </div>
  <section class="w-full min-h-screen bg-neutral-800 flex flex-col md:flex-row">
    <div class="relative w-full md:w-1/2 h-[60vh] md:h-screen overflow-hidden">
      <video class="absolute inset-0 w-full h-full object-cover" autoplay muted loop playsinline >
        <source src="/video/video-himarcoffe-dua.mp4" type="video/mp4" />
      </video>
      <div class="absolute inset-0 bg-black/20"></div>
    </div>
    <div class="w-full md:w-1/2 flex items-center px-6 md:px-20 mt-12 md:mt-0">
      <div class="max-w-xl space-y-4 text-center md:text-left">
        <h2 class="font-inter text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-yellow-700"> The Signature of Himar</h2>
        <p class="font-inter text-base sm:text-lg md:text-xl leading-relaxed text-stone-200"> Himar hadir di Garut, menggunakan biji kopi pilihan dari petani mitra sejak tahun 2022.</p>
        <p class="font-inter text-base sm:text-lg md:text-xl leading-relaxed text-stone-200">Seiring waktu, Himar berkembang dengan membuka beberapa outlet dan berkolaborasi dengan Hotel Mercure untuk memperluas jangkauan ke lebih banyak pecinta kopi.</p>
        <p class="font-inter text-base sm:text-lg md:text-xl leading-relaxed text-stone-200">Selain menghadirkan produk terbaik, outlet Himar juga menyediakan aneka makanan ringan sebagai teman menikmati kopi. </p>
      </div>
    </div>
  </section>
  <section class="relative py-40 bg-[#3E2723] text-white overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-black"></div>
    <div class="relative max-w-7xl mx-auto px-6">
      <div class="text-center mb-16 sm:mb-20 px-4">
        <h2 class="font-inter font-semibold text-white text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-tight mb-4 sm:mb-6"> Menemani Setiap <span class="text-yellow-700">Tugasmu</span></h2>
        <p class="font-inter text-lg sm:text-xl md:text-2xl leading-relaxed text-stone-200 max-w-3xl mx-auto">Dengan Himar Coffee, fokus bertahan lebih lama dan ide mengalir tanpa jeda.</p>
      </div>
      <div class="relative flex justify-center items-center">
        <img :src="tugas" alt="Mahasiswa mengerjakan tugas dengan laptop" class="w-full max-w-3xl rounded-3xl shadow-2xl object-cover" />
        <div class="hidden md:block absolute left-6 top-1/4 bg-white/10 backdrop-blur-md rounded-2xl p-5 w-56 shadow-lg">
          <h3 class="font-inter text-base font-semibold text-yellow-700 mb-1">  Fokus Lebih Lama </h3>
          <p class="font-inter text-stone-300 text-sm leading-relaxed"> Racikan kopi yang membantu kamu tetap konsisten mengerjakan tugas.</p>
        </div>
        <div class="hidden md:block absolute right-6 bottom-1/4 bg-white/10 backdrop-blur-md rounded-2xl p-5 w-56 shadow-lg">
          <h3 class="font-inter text-base font-semibold text-yellow-700 mb-1"> Teman Setia </h3>
          <p class="font-inter text-stone-300 text-sm leading-relaxed">  Dari deadline malam hingga pagi hari. </p>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>

    html, body {
      overflow-x: hidden;
    }

</style>

