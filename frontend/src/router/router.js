import { createRouter, createWebHistory } from 'vue-router'
import Navigasi from '../components/Navigasi.vue'
import Home from '../views/Beranda.vue'
import Produk from '../views/Produk.vue'
import Promo from '../views/Promo.vue'
import Event from '../views/Event.vue'
import InfoKemitraanKerjasama from '../views/InfoKemitraanKerjasama.vue'
import InfoKemitraanKerjasamaDua from '../views/info_kemitraan_kerjasama/paket_outlet.vue'
import Kontak from '../views/Kontak.vue'
import Daftar from '../views/Daftar.vue'
import Login from '../views/Login.vue'
import Dashboard from '@/views/dashboard/Dashboard.vue'
import Produk_dashboard from '@/views/dashboard/Produk_dashboard.vue'
import DashboardHome from '../views/dashboard/DashboardHome.vue'
import PaymentLog from '../views/dashboard/PaymentLog.vue'
import OrderItem from '../views/dashboard/OrderItem.vue'
import Order from '../views/dashboard/Order.vue'

const routes = [
  {
    path: '/',
    component: Navigasi,
    children: [
      {
        path: '',
        name: 'Home',
        component: Home,
      },
      {
        path: 'produk',
        name: 'Produk',
        component: Produk,
      },
      {
        path: 'promo',
        name: 'Promo',
        component: Promo,
      },
      {
        path: 'event',
        name: 'Event',
        component: Event,
      },
      {
        path: 'kontak',
        name: 'Kontak',
        component: Kontak,
      },
      {
        path: 'info-kemitraan-kerjasama',
        name: 'InfoKemitraanKerjasama',
        component: InfoKemitraanKerjasama,
      },
      {
        path: 'info-kemitraan/paket-outlet',
        name: 'PaketOutlet',
        component: InfoKemitraanKerjasamaDua,
      },
      {
        path: 'produk/:slug',
        name: 'produk-detail',
        component: () => import('@/views/penjelasan/penjelasan_produk.vue')
      }
    ]
  },
  {
    path: '/register',
    name: 'Daftar',
    component: Daftar,
    meta: { hideFooter: true }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { hideFooter: true }
  },
  {
    path: '/dashboard',
    component: Dashboard,
    meta: { hideFooter: true },
    children: [
      {
        path: '',
        name: 'DashboardHome',
        component: DashboardHome,
      },
      {
        path: '/produk_dashboard',
        name: 'Products',
        component: Produk_dashboard,
      },
      {
        path: '/payment_log',
        name: 'PaymentLog',
        component: PaymentLog
      },
      {
        path: '/orders/:orderId',
        name: 'OrderItem',
        component: OrderItem,
      },
      {
        path: '/orders',
        name: 'Order',
        component: Order,
      }
    ]
  }
 
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router



