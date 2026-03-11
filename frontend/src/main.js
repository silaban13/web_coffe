import { createApp } from 'vue'
import './style.css'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router/router.js'
import AOS from 'aos'
import 'aos/dist/aos.css'

const app = createApp(App)

AOS.init({
  offset: 120,
  duration: 1400,
  easing: 'ease-in-out',
  mirror: true
})

app.use(createPinia())

app.use(router)
app.mount('#app')

