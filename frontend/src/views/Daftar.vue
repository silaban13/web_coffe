<script setup>
  import logo from '@/assets/Logo Himar Coffee.png'
  import axios from "axios"
  import { reactive, ref } from "vue"
  import { useRouter } from "vue-router"

  const router = useRouter()

  const form = reactive({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    phone: "",
  })

  const resetForm = () => {
    form.name = ""
    form.email = ""
    form.password = ""
    form.password_confirmation = ""
    form.phone = ""
  }

  const loading = ref(false)
  const register = async () => {
    loading.value = true
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/register", {
        ...form,
        role: "customer",
      })

      console.log(res.data)
      alert("Register berhasil!")
      if (form.password === form.password_confirmation) {
        resetForm()
      }
      router.push("/login")
    } catch (err) {
      alert(err.response?.data?.message || "Register gagal")
    } finally {
      loading.value = false
    }
  }

</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div class="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6">
      <header class="flex justify-between items-center mb-6">
        <div class="flex items-center gap-2 font-extrabold">
          <img :src="logo" alt="logo" class="h-8 w-auto object-contain" />
          <h1 class="text-lg">Himar Coffee</h1>
        </div>
        <span class="text-base font-semibold text-gray-600">Registrasi</span>
      </header>
      <section class="w-full">
        <form class="space-y-3" @submit.prevent="register">
          <div>
            <label class="block font-bold text-[#4F5665] text-sm">Full Name</label>
            <input v-model="form.name" type="text" name="name" placeholder="Enter your full name" class="mt-1 w-full rounded-xl border border-[#8B5E3C] p-2 text-sm focus:ring-1 focus:ring-[#8B5E3C]"/>
          </div>
          <div>
            <label class="block font-bold text-[#4F5665] text-sm">Email address :</label>
            <input v-model="form.email" type="email" placeholder="Enter your email address" class="mt-1 w-full rounded-xl border border-[#8B5E3C] text-[#6F4E37] p-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]" />
          </div>
          <div>
            <label class="block font-bold text-[#4F5665] text-sm">Password :</label>
            <input v-model="form.password" type="password" placeholder="Enter your password" class="mt-1 w-full rounded-xl border border-[#8B5E3C] text-[#6F4E37] p-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]" />
          </div>
          <div>
            <label class="block font-bold text-[#4F5665] text-sm">  Confirm Password : </label>
            <input v-model="form.password_confirmation" type="password" placeholder="Confirm your password" class="mt-1 w-full rounded-xl border border-[#8B5E3C] text-[#6F4E37] p-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]" />
          </div>
          <div>
            <label class="block font-bold text-[#4F5665] text-sm">Phone Number :</label>
            <input v-model="form.phone" type="text" placeholder="Enter your phone number" class="mt-1 w-full rounded-xl border border-[#8B5E3C] text-[#6F4E37] p-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]" />
          </div>
          <input type="hidden" name="role" value="customer" />
          <button type="submit" :disabled="loading" class="w-full rounded-xl bg-yellow-500 p-2 font-bold text-white disabled:opacity-50"> {{ loading ? "Loading..." : "Signup" }}</button>
          <RouterLink to="/auth/login">
            <button type="button" class="w-full rounded-xl bg-gray-800 p-2 text-base font-bold text-white shadow">Login here</button>
          </RouterLink>
        </form>
      </section>
    </div>
  </div>
</template>

