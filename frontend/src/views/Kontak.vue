<script setup>

  import InstagramIcon from '@/assets//instagram.png';
  import TiktokIcon from '@/assets//tiktok.png';
  import YoutubeIcon from '@/assets//youtube.png';

</script>

<template>

  <div>
    <section class="bg-[#3E2723] from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 py-20" >
      <div class="container mx-auto px-4">
        <div class="max-w-3xl mx-auto text-center">
          <h1 class="font-inter text-white text-center font-semibold text-5xl md:text-7xl tracking-tight leading-tight"> Hubungi <span class="text-yellow-700">Kami</span></h1>
          <p class="font-inter text-2xl leading-relaxed text-stone-200"> Kami menerima masukan dari anda, isikan pada kotak dibawah ini saran, masukan ataupun informasi dari anda yang kami butuhkan </p>
        </div>
      </div>
    </section>
    <section class="py-20 bg-neutral-800 dark:bg-gray-900">
      <div class="container mx-auto px-4">    
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div class="flex flex-col space-y-8">
            <div class="relative -ml-12 lg:-ml-24">
              <div class="w-full h-80 md:h-[420px] lg:h-[600px] rounded-xl overflow-hidden shadow-lg"> 
                <iframe class="w-full h-full border-0" title="" loading="lazy" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3958.216839034693!2d107.90923597357039!3d-7.216088670848775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68b1b1f85cc951%3A0x732d32e61e5a82e3!2sJl.%20Ahmad%20Yani%20No.202%2C%20Kota%20Wetan%2C%20Kec.%20Garut%20Kota%2C%20Kabupaten%20Garut%2C%20Jawa%20Barat%2044111!5e0!3m2!1sid!2sid!4v1766504533358!5m2!1sid!2sid" ></iframe>
              </div>
            </div>
            <div class="flex flex-col md:flex-row md:justify-between gap-8">
              <div class="flex items-start space-x-4">
                <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white shrink-0">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 class="text-xl font-semibold text-gray-100">Alamat HIMAR</h4>
                  <p class="text-gray-300 text-sm">
                    Jl. Ahmad Yani No. 202, Garut 44111
                    <br />
                    Kota Wetan, Kec.Garut Kota, Kabupaten Garut, Jawa Barat 44111
                  </p>
                </div>
              </div>
              <div>
                <h4 class="text-xl font-semibold text-gray-100 mb-3">Media Sosial HIMAR</h4>
                <div class="flex space-x-4">
                  <a class="w-10 h-10 bg-gray-200 dark:bg-gray-800 rounded-lg flex items-center justify-center hover:bg-pink-500 transition" href=" https://www.instagram.com/himarcoffee/">
                    <img :src="InstagramIcon" alt="" class="w-5 h-5" />
                  </a>
                  <a class="w-10 h-10 bg-gray-200 dark:bg-gray-800 rounded-lg flex items-center justify-center hover:bg-black transition" href="https://www.tiktok.com/@himarcoffee?_t=ZS-8vWNU9ERdZA&_r=1">
                    <img :src="TiktokIcon" alt="" class="w-5 h-5" />
                  </a>
                  <a class="w-10 h-10 bg-gray-200 dark:bg-gray-800 rounded-lg flex items-center justify-center hover:bg-red-600 transition" href="https://youtube.com/@himarcoffee?si=c6i7Q68vDUnr02Zx">
                    <img :src="YoutubeIcon" alt="" class="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div class="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl">
            <form class="space-y-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Nama Kamu</label>
                <input type="text" class="w-full px-4 py-3 rounded-lg border border-amber-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-600 focus:border-amber-600 transition" placeholder="John Doe"/>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Alamat Email</label>
                <input type="email" class="w-full px-4 py-3 rounded-lg border border-amber-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-600 focus:border-amber-600 transition" placeholder="john@example.com"/>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"> No Hp</label>
                <input type="text" class="w-full px-4 py-3 rounded-lg border border-amber-700 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-600 focus:border-amber-600 transition" placeholder="081311111"/>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"> Saran atau Masukan</label>
                <textarea rows="5" class="w-full px-4 py-3 rounded-lg border border-amber-700 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-600 focus:border-amber-600 focus:border-transparent resize-none" placeholder="Saran..." ></textarea>
              </div>
              <button type="submit" class="w-full px-6 py-4 bg-gradient-to-r  bg-[#b6895b] hover:bg-amber-400 text-neutral-900 rounded-lg font-semibold hover:shadow-xl transition-shadow"> Send Message </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
