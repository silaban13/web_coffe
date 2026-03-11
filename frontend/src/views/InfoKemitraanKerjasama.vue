<script setup>

    import { reactive, ref } from 'vue'

    const form = reactive({ name: '', phone: '', email: '', message: '' })
    const submitted = ref(false)
    function submitForm() {
        console.log('KIRIM FORM', { ...form })
        submitted.value = true
        setTimeout(() => submitted.value = false, 5000)
    }

    function resetForm() {
        form.name = ''
        form.phone = ''
        form.email = ''
        form.message = ''
    }

</script>

<template>
    <div class="bg-neutral-800 text-gray-800">
    <!-- <div class="min-h-screen bg-neutral-800 text-gray-800"> -->

        <section class="relative bg-cover bg-center">
            <div class="absolute inset-0 bg-[#3E2723]/80"></div>
            <div class="relative max-w-6xl mx-auto px-6 py-24">
                <div class="max-w-4xl">
                    <h1 class="font-inter text-6xl font-bold text-gray-100 leading-snug"> Bergabung Menjadi Mitra Strategis <span class="text-amber-300"> Himar</span> </h1>
                    <p class="font-inter text-2xl leading-relaxed text-stone-200"> Kami mencari calon mitra untuk bekerjasama dalam pengembangan outlet Himar di wilayah / kota strategis. </p>
                    <p class="font-inter text-2xl leading-relaxed text-stone-200"> Pengalaman kami sejak tahun 2022 membuktikan bahwa Himar diminati oleh konsumen.</p>
                    <p class="font-inter text-2xl leading-relaxed text-stone-200"> Produk kami yang unik mampu menciptakan pasar tersendiri.</p>
                    <p class="font-inter text-2xl leading-relaxed text-stone-200"> Untuk itulah kami membuka peluang kerjasama strategis untuk mengembangkan brand Himar bersama. </p>
                    <p class="font-inter text-2xl leading-relaxed text-stone-200"> Melalui konsep lisensi, kami berharap Himar dapat berkembang ke seluruh Indonesia.</p>
                    <div class="mt-10 flex flex-wrap gap-4">
                        <RouterLink to="/info-kemitraan/paket-outlet" class="inline-flex items-center gap-3 bg-[#b6895b] hover:bg-[#a1744c] text-neutral-900 font-semibold px-8 py-3 rounded-full transition"> Lihat Paket Outlet
                            <span class="text-lg">→</span>
                        </RouterLink>
                        <a  href="/kontak" class="inline-flex items-center border border-white/40 text-white px-8 py-3 rounded-full hover:bg-white/10 transition"> Hubungi Kami</a>
                    </div>
                </div>
            </div>
        </section>
        <main class="max-w-6xl mx-auto px-6 py-20 space-y-28">
        <!-- <main class="mb-10 max-w-6xl mx-auto px-6 py-12">   -->
            <section class="relative  px-6 py-28 text-white">
                <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
                    <div class="lg:col-span-2">
                        <h2 class="font-inter text-4xl md:text-5xl font-extrabold mb-6 text-[#b6895b]"> Keunggulan Kemitraan Lisensi Himar </h2>
                        <p class="font-inter text-2xl leading-relaxed text-stone-200"> Dengan konsep lisensi Himar, investor mendapatkan sistem bisnis siap pakai yang dirancang untuk pertumbuhan jangka panjang, stabil, dan terukur. </p>
                        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <li class="group bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition">
                            <div class="flex items-start gap-4">
                                <span class="text-[#b6895b] text-2xl font-bold">01</span>
                                <div>
                                    <h3 class="text-2xl font-semibold mb-1">Masa Lisensi 7 Tahun</h3>
                                    <p class="font-inter text-xl leading-relaxed text-stone-200">Investor berhak melakukan kerjasama dengan Himar selama 7 tahun</p>
                                </div>
                            </div>
                            </li>
                            <li class="group bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition">
                                <div class="flex items-start gap-4">
                                    <span class="text-[#b6895b] text-2xl font-bold">02</span>
                                    <div>
                                        <h3 class="text-2xl font-semibold mb-1">Sistem Online & Real-time</h3>
                                        <p class="font-inter text-xl leading-relaxed text-stone-200"> Mendapatkan manajemen aplikasi sistem yang terarah dan terstruktur berbasis online dan real time selama masa kerjasama. </p>
                                    </div>
                                </div>
                            </li>
                            <li class="group bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition">
                                <div class="flex items-start gap-4">
                                    <span class="text-[#b6895b] text-2xl font-bold">03</span>
                                    <div>
                                        <h3 class="text-2xl font-semibold mb-1">Bimbingan Teknis</h3>
                                        <p class="font-inter text-xl leading-relaxed text-stone-200"> Mendapatkan bimbingan teknis dan manajemen pengelolaan otlet secara terpusat. </p>
                                    </div>
                                </div>
                            </li>
                            <li class="group bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition">
                                <div class="flex items-start gap-4">
                                    <span class="text-[#b6895b] text-2xl font-bold">04</span>
                                    <div>
                                        <h3 class="text-2xl font-semibold mb-1">Marketing Nasional</h3>
                                        <p class="font-inter text-xl leading-relaxed text-stone-200"> Melakukan kegiatan marketing secara nasional (terpusat) baik secara digital ataupun offline. </p>
                                    </div>
                                </div>
                            </li>
                            <li class="group bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition">
                                <div class="flex items-start gap-4">
                                    <span class="text-[#b6895b] text-2xl font-bold">05</span>
                                    <div>
                                        <h3 class="text-xl font-semibold mb-1">Pendampingan Teknis</h3>
                                        <p class="font-inter text-xl leading-relaxed text-stone-200"> Pendampingan secara teknis dan pemenuhan kebutuhan hingga pengawasan outlet secara berkala dan teratur. </p>
                                    </div>
                                </div>
                            </li>
                            <li class="group bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition">
                                <div class="flex items-start gap-4">
                                    <span class="text-[#b6895b] text-2xl font-bold">06</span>
                                    <div>
                                        <h3 class="text-xl font-semibold mb-1">Pengembangan Mandiri</h3>
                                        <p class="font-inter text-xl leading-relaxed text-stone-200"> Pengembangan outlet tetap fleksibel sesuai kaidah lisensi.</p>
                                    </div>
                                </div>
                            </li>
                            <li class="group bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition sm:col-span-2">
                                <div class="flex items-start gap-4">
                                    <span class="text-[#b6895b] text-2xl font-bold">07</span>
                                    <div>
                                        <h3 class="text-xl font-semibold mb-1">Bahan Baku Higienis</h3>
                                        <p class="font-inter text-xl leading-relaxed text-stone-200"> Penyediaan bahan baku terstandar, higienis, dan terencana.</p>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <aside class="relative bg-gradient-to-br from-[#b6895b]/20 to-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm h-fit sticky top-28">
                        <h4 class="text-2xl font-bold mb-6 text-[#b6895b]"> Ringkasan Kemitraan </h4>
                        <dl class="space-y-6 text-lg">
                            <div>
                                <dt class="text-gray-400">Model Kerjasama</dt>
                                <dd class="font-semibold">Autopilot / Investor Aktif</dd>
                            </div>
                            <div>
                                <dt class="text-gray-400">Masa Kontrak</dt>
                                <dd class="font-semibold">7 Tahun</dd>
                            </div>
                            <div>
                                <dt class="text-gray-400">Sistem Operasional</dt>
                                <dd class="font-semibold">Online & Real-time Dashboard</dd>
                            </div>
                            <div>
                                <dt class="text-gray-400">Dukungan</dt>
                                <dd class="font-semibold"> Pelatihan, bahan baku terjamin, marketing nasional </dd>
                            </div>
                        </dl>
                        <a href="/kontak" class="mt-8 block text-center bg-[#b6895b] hover:bg-amber-400 text-neutral-900 font-semibold py-3 rounded-xl transition"> Ajukan Kemitraan </a>
                    </aside>
                </div>
            </section>
            <div class="relative mb-10 rounded-3xl overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-[#5d4037] via-[#6d4c41] to-[#4e342e] opacity-95"></div>
                <div class="relative px-10 py-14 md:px-16 md:py-20">
                    <h2 class="text-4xl md:text-5xl font-inter font-bold text-[#f5d7a1] mb-6 leading-tight"> Peluang Lisensi Bisnis Himar </h2>
                    <p class="font-inter text-3xl leading-relaxed text-stone-200">
                        Berdasarkan perjalanan dan pengalaman bisnis Himar, mulai tahun <span class="font-semibold">2025</span>
                        kami secara resmi membuka peluang jaringan bisnis dengan konsep lisensi.
                    </p>
                    <p class="font-inter text-3xl leading-relaxed text-stone-200">
                        Kami mengundang calon mitra strategis untuk bersama-sama mengembangkan
                        brand Himar di berbagai wilayah Indonesia.
                    </p>
                    <p class="font-inter text-3xl leading-relaxed text-stone-200">
                        Peluang ini terbuka luas bagi investor yang ingin tumbuh
                        secara <span class="font-semibold text-[#f5d7a1]">berkelanjutan & terukur</span>.
                    </p>
                </div>
            </div>
            <section class="mb-24">
                <h2 class="text-4xl md:text-5xl font-extrabold text-[#b6895b] mb-14"> Model Kerjasama Lisensi </h2>
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-14">
                    <article class="relative bg-white/5 backdrop-blur-md border border-[#b6895b]/30 rounded-[2.5rem] p-12 hover:bg-white/10 transition">
                        <span class="absolute -top-6 left-10 bg-[#b6895b] text-neutral-900 px-6 py-2 rounded-full text-lg font-bold"> Model 01 </span>
                        <h3 class="text-3xl font-bold mb-6 text-[#f5d7a1]"> Autopilot <span class="text-gray-300">(Investor Pasif)</span> </h3>
                        <p class="text-xl text-gray-300 leading-relaxed mb-8"> Investor menyerahkan modal operasional kepada Himar Pusat, yang kemudian akan mengelola outlet. Profit dibagikan sesuai perjanjian.</p>
                        <ul class="space-y-4 text-xl text-gray-200 mb-10">
                            <li>✔ Investor menerima profit bulanan.</li>
                            <li>✔ Modal dikelola Himar Pusat.</li>
                            <li>✔ Investor bersifat pasif; cocok untuk investor yang tidak ingin terlibat Operasional</li>
                        </ul>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="bg-black/20 p-6 rounded-2xl">
                                <h4 class="font-semibold text-[#b6895b] text-xl mb-2">Keuntungan</h4>
                                <p class="text-gray-300 text-xl"> Cepat beroperasi, pengelolaan profesional.</p>
                            </div>
                            <div class="bg-black/20 p-6 rounded-2xl">
                                <h4 class="font-semibold text-red-300 text-xl mb-2"></h4>
                                <p class="text-gray-300 text-xl"> Kontrol operasional terbatas. </p>
                            </div>
                        </div>
                    </article>
                    <article class="relative bg-white/5 backdrop-blur-md border border-[#b6895b]/30 rounded-[2.5rem] p-12 hover:bg-white/10 transition">
                    <span class="absolute -top-6 left-10 bg-[#b6895b] text-neutral-900 px-6 py-2 rounded-full text-lg font-bold"> Model 02 </span>
                    <h3 class="text-3xl font-bold mb-6 text-[#f5d7a1]"> Investor Aktif</h3>
                    <p class="text-xl text-gray-300 leading-relaxed mb-8">
                        Investor terlibat langsung dalam pengawasan dan pengelolaan outlet
                        dengan panduan serta standar operasional dari Himar Pusat.
                    </p>
                    <ul class="space-y-4 text-xl text-gray-200 mb-10">
                        <li>✔ Kontrol langsung operasional outlet</li>
                        <li>✔ Transfer knowledge & sistem bisnis</li>
                        <li>✔ Cocok untuk pengembangan jangka panjang</li>
                    </ul>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="bg-black/20 p-6 rounded-2xl">
                            <h4 class="font-semibold text-[#b6895b] text-xl mb-2">Keuntungan</h4>
                            <p class="text-gray-300 text-xl"> Kontrol penuh & pemahaman bisnis mendalam.</p>
                        </div>
                        <div class="bg-black/20 p-6 rounded-2xl">
                            <h4 class="font-semibold text-red-300 text-xl mb-2">Pertimbangan</h4>
                            <p class="text-gray-300 text-xl"> Membutuhkan waktu & manajemen SDM.</p>
                        </div>
                    </div>
                    </article>
                </div>
            </section>
            <section class="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div class="group bg-white/5 backdrop-blur-md border border-[#b6895b]/30 rounded-2xl p-10 shadow-lg hover:bg-white/10 transition-all duration-300" >
                    <h3 class="text-3xl font-bold mb-6 text-[#f5d7a1]"> Hak & Kewajiban Investor </h3>
                    <ul class="space-y-5 text-xl text-gray-200">
                        <li class="flex items-start gap-4">
                            <span class="mt-1 w-6 h-6 rounded-full bg-[#b6895b] text-neutral-900 flex items-center justify-center text-sm font-bold">✓</span>
                            <p>Hak menggunakan brand <strong>Himar</strong> selama <strong>7 tahun</strong>.</p>
                        </li>
                        <li class="flex items-start gap-4">
                            <span class="mt-1 w-6 h-6 rounded-full bg-[#b6895b] text-neutral-900 flex items-center justify-center text-sm font-bold">✓</span>
                            <p>Mendapatkan profit dan dukungan marketing nasional.</p>
                        </li>
                        <li class="flex items-start gap-4">
                            <span class="mt-1 w-6 h-6 rounded-full bg-red-400 text-neutral-900 flex items-center justify-center text-sm font-bold">!</span>
                            <p>Wajib membayar biaya lisensi/royalti, mengikuti <strong>SOP</strong>, dan menyampaikan laporan bulanan.</p>
                        </li>
                    </ul>
                </div>
                <div class="group bg-white/5 backdrop-blur-md border border-[#b6895b]/30 rounded-2xl p-10 shadow-lg hover:bg-white/10 transition-all duration-300" >
                    <h3 class="text-3xl font-bold mb-6 text-[#f5d7a1]">Hak & Kewajiban Himar Pusat</h3>
                    <ul class="space-y-5 text-xl text-gray-200">
                        <li class="flex items-start gap-4">
                            <span class="mt-1 w-6 h-6 rounded-full bg-[#b6895b] text-neutral-900 flex items-center justify-center text-sm font-bold">✓</span>
                            <p>Menerima pembayaran lisensi serta melakukan evaluasi berkala.</p>
                        </li>
                        <li class="flex items-start gap-4">
                            <span class="mt-1 w-6 h-6 rounded-full bg-[#b6895b] text-neutral-900 flex items-center justify-center text-sm font-bold">✓</span>
                            <p> Memberikan pelatihan, suplai bahan baku, dan dukungan pra-pembukaan minimal <strong>6 bulan</strong>.</p>
                        </li>
                        <li class="flex items-start gap-4">
                            <span class="mt-1 w-6 h-6 rounded-full bg-[#b6895b] text-neutral-900
                                        flex items-center justify-center text-sm font-bold">✓</span>
                            <p>Melaksanakan kegiatan marketing nasional untuk kemajuan outlet mitra.</p>
                        </li>
                    </ul>
                </div>
            </section>
            <section class="mt-8">
                <h2 class="text-yellow-700 text-3xl font-semibold mb-3">Pertanyaan Umum</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <details class="bg-white p-4 rounded-md shadow-sm">
                        <summary class="text-xl font-medium">Berapa lama proses membuka outlet?</summary>
                        <p class="text-xl mt-2 text-gray-600">Rata-rata 2-3 bulan (tergantung renovasi & perizinan).</p>
                    </details>
                    <details class="bg-white p-4 rounded-md shadow-sm">
                        <summary class="text-xl font-medium">Apakah ada pelatihan untuk karyawan?</summary>
                        <p class="mt-2 text-xl text-gray-600">Ya — Himar Pusat menyediakan training dan simulasi operasional.</p>
                    </details>
                </div>
            </section>
        </main>
    </div>
</template>

<style scoped>
    section {
        scroll-margin-top: 80px;
    }
</style>

