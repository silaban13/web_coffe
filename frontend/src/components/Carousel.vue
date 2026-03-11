<script setup>
    import { ref, onMounted, onUnmounted } from 'vue'
    import darkTerror from '@/assets/Dark-Terror.jpeg'
    import cold from '@/assets/cold-beverages.jpeg'
    import refresh from '@/assets/refreshment.jpeg'

    const slides = [
    { image: darkTerror, alt: 'Slide 1' },
    { image: cold, alt: 'Slide 2' },
    { image: refresh, alt: 'Slide 3' },
    ]

    const current = ref(0)
    let interval = null

    const next = () => {
    current.value = (current.value + 1) % slides.length
    }

    const prev = () => {
    current.value =
        (current.value - 1 + slides.length) % slides.length
    }
    onMounted(() => {
    interval = setInterval(next, 5000) 
    })
    onUnmounted(() => {
    clearInterval(interval)
    })

</script>

<template>
    <div class="relative w-full overflow-hidden rounded-2xl">
      <div class="relative w-full overflow-hidden rounded-2xl bg-[#3E2723]">
        <div class="flex transition-transform duration-700 ease-in-out" :style="{ transform: `translateX(-${current * 100}%)` }">
          <div v-for="(slide, index) in slides" :key="index" class="min-w-full h-[400px] sm:h-[500px] flex items-center justify-center" >
            <img :src="slide.image" :alt="slide.alt" class="max-h-full max-w-full object-contain"/>
          </div>
        </div>
      </div>
      <button  @click="prev" class="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 p-3 rounded-full text-white transition"> ‹</button>
      <button @click="next" class="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 p-3 rounded-full text-white transition"> › </button>
      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        <button v-for="(slide, index) in slides" :key="index"  @click="current = index"  class="w-3 h-3 rounded-full transition"  :class="current === index ? 'bg-yellow-600' : 'bg-white/40'" ></button>
      </div>
    </div>
</template>
