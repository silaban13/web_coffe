<script setup>
  import logo from '@/assets/Logo Himar Coffee.png'
  import { reactive, ref } from "vue"
  import axios from "axios"
  import { useRouter } from "vue-router"

  
  const loading = ref(false)
  const router = useRouter()

  const form = reactive({
    email: "",
    password: ""
  })

  const login = async () => {
      loading.value = true
      try {
        const res = await axios.post("http://127.0.0.1:8000/api/login", form)

        localStorage.setItem("token", res.data.access_token)
        alert("Login berhasil")
        router.push("/dashboard")

      } catch (err) {
        alert(err.response?.data?.message || "Login gagal")
      } finally {
        loading.value = false
    }
  }


</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div class="w-full max-w-md bg-white rounded-2xl shadow-xl p-6"> 
      <header class="flex justify-between items-center mb-6">
        <div class="flex items-center font-extrabold gap-2">
          <img :src="logo" alt="logo" class="w-10 h-8 object-contain" />
          <h1 class="text-lg">Himar Coffee</h1>
        </div>
        <span class="text-base font-semibold text-gray-600">Login</span>
      </header>
      <form class="space-y-3" @submit.prevent="login">
        <div>
          <label class="font-bold text-gray-600 text-sm">Email address</label>
          <input type="email" v-model="form.email" placeholder="Enter your email" class="mt-1 w-full rounded-xl border border-[#8B5E3C] p-2 text-sm focus:ring-1 focus:ring-[#8B5E3C]"/>
        </div>
        <div>
          <label class="font-bold text-gray-600 text-sm">Password</label>
          <input type="password" v-model="form.password" placeholder="Enter your password" class="mt-1 w-full rounded-xl border border-[#8B5E3C] p-2 text-sm focus:ring-1 focus:ring-[#8B5E3C]" />
        </div>
        <div class="flex justify-between items-center text-xs">
          <label class="flex items-center gap-2 text-gray-500">
          <input type="checkbox" class="rounded border-gray-300" />Remember me</label>
          <a href="#" class="text-yellow-700 font-medium hover:underline">Forgot password? </a>
        </div>
        <button  type="submit"  :disabled="loading" class="w-full bg-yellow-700 hover:bg-yellow-600 transition text-white font-bold py-2 rounded-xl shadow" >  {{ loading ? "Logging in..." : "Login" }}</button>
        <div class="relative flex items-center my-5">
          <div class="flex-grow border-t border-gray-300"></div>
          <span class="mx-3 text-xs text-gray-500 bg-white px-2"> Don’t have an account? </span>
          <div class="flex-grow border-t border-gray-300"></div>
        </div>
        <button type="button" class="w-full bg-gray-800 hover:bg-gray-700 transition text-white font-bold py-2 rounded-xl shadow"> Sign up here</button>
      </form>
    </div>
  </div>
</template>

