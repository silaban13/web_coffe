<script setup>   
    import { useRoute } from 'vue-router'
    const route = useRoute()
    const products = [
      {
        slug: 'dark-terror',
        title: 'Dark Terror',
        tag: 'Honey • Bold • Warm Finish',
        description: [
          'Sensasi kopi hitam yang kuat dengan rasa dan aroma menyerupai fermentasi madu.',
          'Dark Terror menyuguhkan kekuatan yang menggugah dipadukan dengan rasa dan aroma manis madu sehingga menciptakan harmoni baru yang memanjakan indra dalam setiap tegukannya.'
        ],
        footer: 'Perfect for mornings & late-night productivity'
      },
      {
        slug: 'merry-gloss',
        title: 'Merry Gloss',
        tag: 'Bourbon • Creamy • Smooth',
        description: [
        'Berisikan kopi susu dengan aroma dan rasa yang menyerupai bourbon',
        'Merry gloss mengikat dengan aroma hangat bourboun dan memiliki karakteristik yang creamy.',
        'Perbaduan baru dalam menikmati kopi sehingga menciptakan sensasi yang lebih kaya akan aroma rasa, ini merupakan gaya baru dalam menikmati kopi masa kini.'
        ],
        footer: 'Relaxed afternoons & casual conversations'
      },
      {
        slug: 'lost-sheep',
        title: 'The Lost Sheep',
        tag: 'Grape • Fruity • Soft Acidity',
        description: [
        'Merupakan kopi susu dengan aroma dan rasa yang merupai fermentasi anggur',
        'The lost sheep menyuguhkan aroma yang kaya dan unik dengan karakteristik yang creamy.',
        'Pengalaman baru dalam menikmati kopi yang dapat mengingatkan anda pada aroma dan rasa fermentasi anggur, ini merupakan sensasi dan gaya baru dalam menikmati kopi masa kini.'
        ],
        footer: 'Exploring new flavors at night'
      }
    ]
    const product = products.find(
      p => p.slug === route.params.slug
    )

</script>
<template>
  <section class="bg-neutral-900 w-full py-32">
    <div class="max-w-6xl mx-auto px-6 min-h-screen flex items-center justify-center">
      <div v-if="product" class="w-full text-center">
        <h1 class="text-5xl md:text-6xl font-bold text-white mb-4 tracking-wide"> {{ product.title }}</h1>
        <p class="text-lg md:text-xl text-[#b6895b] tracking-widest uppercase mb-12"> {{ product.tag }} </p>
        <div class="max-w-4xl mx-auto text-left space-y-6">
          <p  v-for="(text, i) in product.description" :key="i" class="text-xl md:text-2xl text-gray-300 leading-relaxed"> {{ text }} </p>
        </div>
        <p class="mt-16 text-sm uppercase tracking-widest text-gray-400">{{ product.footer }}</p>
      </div>
      <div v-else class="text-center text-gray-400 text-xl">
        Produk tidak ditemukan
      </div>
    </div>
  </section>
</template>





