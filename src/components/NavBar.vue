<template>
  <header class="bg-theme-dark/95 backdrop-blur-md sticky top-0 z-50 border-b border-white/5 w-full">
    <nav class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center w-full">
      
      <router-link to="/" class="text-2xl font-serif font-bold text-gray-900 tracking-wide">
        Estaris<span class="text-theme-gold">.</span>
      </router-link>

      <div class="hidden md:flex space-x-8 text-sm font-bold tracking-widest uppercase">
        <router-link to="/" class="text-theme-muted hover:text-gray-300 transition-colors">Home</router-link>
        <router-link to="/barbing" class="text-theme-muted hover:text-gray-300 transition-colors">Grooming</router-link>
        <router-link to="/restaurant" class="text-theme-muted hover:text-gray-300 transition-colors">Cuisine</router-link>
      </div>

      <button @click="toggleMenu" class="md:hidden text-gray-700 focus:outline-none hover:text-theme-gold transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path v-if="!isOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <transition name="fade">
      <div v-if="isOpen" class="md:hidden bg-gray-800 border-t border-white/10 absolute w-full left-0 shadow-2xl">
        <div class="flex flex-col p-6 space-y-4 text-center">
          <router-link @click="toggleMenu" to="/" class="text-white hover:text-gray-300 font-bold uppercase tracking-widest text-sm py-2">Home</router-link>
          <router-link @click="toggleMenu" to="/barbing" class="text-white hover:text-gray-300 font-bold uppercase tracking-widest text-sm py-2">Barbing Saloon</router-link>
          <router-link @click="toggleMenu" to="/restaurant" class="text-white hover:text-gray-300 font-bold uppercase tracking-widest text-sm py-2">Restaurant</router-link>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const isOpen = ref(false)
const toggleMenu = () => {
  isOpen.value = !isOpen.value
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>