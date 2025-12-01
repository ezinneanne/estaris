<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import Vapi from '@vapi-ai/web';
import NavBar from '../components/NavBar.vue';
import TheFooter from '../components/TheFooter.vue';

const VAPI_KEY = import.meta.env.VITE_VAPI_KEY;
const RESTAURANT_ASSISTANT_ID = import.meta.env.VITE_RESTAURANT_ASSISTANT_ID;

if (!VAPI_KEY) console.warn('VAPI public key missing. Set VITE_VAPI_KEY in your .env');
if (!RESTAURANT_ASSISTANT_ID) console.warn('Restaurant assistant id missing. Set VITE_RESTAURANT_ASSISTANT_ID in your .env');

const vapi = new Vapi(VAPI_KEY || '');
const isCallActive = ref(false);
const status = ref("Maitre D' Available");

// Mock Data
const featuredDishes = [
  { name: 'Jollof Royale', price: '₦8,500', tags: 'Spicy • Seafood', img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=1980&auto=format&fit=crop' },
  { name: 'Grilled Croaker', price: '₦12,000', tags: 'Fresh Catch • Herbs', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=2070&auto=format&fit=crop' },
  { name: 'Suya Platter', price: '₦6,500', tags: 'Beef • Chicken • Spice', img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=1974&auto=format&fit=crop' }
];

const toggleCall = async () => {
  if (isCallActive.value) {
    try {
      await vapi.stop();
      status.value = 'Call Ended';
    } catch (err) {
      console.error('Error stopping vapi', err);
      status.value = 'Error stopping call';
    }
  } else {
    status.value = "Connecting...";
    try {
      await vapi.start(RESTAURANT_ASSISTANT_ID);
      status.value = "Reservation Line Open";
    } catch (e) {
      console.error(e);
      status.value = "Connection Failed";
    }
  }
};

onMounted(() => {
  vapi.on('call-start', () => { isCallActive.value = true; status.value = "Reservation Line Open"; });
  vapi.on('call-end', () => { isCallActive.value = false; status.value = "Call Ended"; });
});
onUnmounted(() => { vapi.stop(); });
</script>

<template>
  <div class="flex flex-col min-h-screen bg-theme-dark">
    <NavBar />

    <main class="flex-grow">
      <section class="relative bg-theme-card py-24 px-6 overflow-hidden">
        <div class="absolute top-0 right-0 w-64 h-64 bg-theme-orange rounded-full blur-[100px] opacity-10"></div>

        <div class="relative z-10 max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div class="flex-1 text-left">
            <h1 class="font-serif text-5xl text-gray-700 mb-6 leading-tight">Taste the <br/>Extraordinary</h1>
            <p class="text-theme-muted mb-8 text-lg">Experience our chef's tasting menu. Reservations are handled exclusively by our AI Concierge.</p>

            <div class="flex flex-col gap-4">
              <button
                @click="toggleCall"
                :class="['px-8 py-4 w-fit rounded-full font-bold text-sm tracking-widest transition-all uppercase flex items-center gap-3',
                isCallActive ? 'bg-red-900 text-gray-700' : 'bg-theme-orange text-gray-700 hover:bg-orange-600']"
              >
                <span v-if="!isCallActive">🎙️ Speak to Reserve</span>
                <span v-else>🛑 End Reservation</span>
              </button>
              <p class="text-xs font-mono text-theme-muted uppercase ml-2">{{ status }}</p>
            </div>
          </div>

          <div class="flex-1">
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" class="rounded-2xl shadow-2xl rotate-3 border-4 border-theme-card" alt="Fine Dining" />
          </div>
        </div>
      </section>

      <section class="py-20 px-6 max-w-7xl mx-auto">
        <div class="flex justify-between items-end mb-12">
          <div>
            <h2 class="font-serif text-3xl text-theme-cream">Chef's Selection</h2>
            <p class="text-theme-muted mt-2">Locally sourced, expertly prepared.</p>
          </div>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <div v-for="dish in featuredDishes" :key="dish.name" class="bg-theme-card rounded-xl overflow-hidden hover:-translate-y-2 transition duration-300">
            <div class="h-48 overflow-hidden">
              <img :src="dish.img" class="w-full h-full object-cover" />
            </div>
            <div class="p-6">
              <div class="flex justify-between items-start mb-2">
                <h3 class="font-bold text-lg text-theme-cream">{{ dish.name }}</h3>
                <span class="text-theme-orange font-serif font-bold">{{ dish.price }}</span>
              </div>
              <p class="text-xs text-theme-muted uppercase tracking-wider">{{ dish.tags }}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-theme-card/50 py-20 border-t border-white/5">
        <div class="max-w-4xl mx-auto text-center px-6">
          <h3 class="font-serif text-2xl mb-8">Opening Hours</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
            <div>
              <span class="block text-theme-orange font-bold mb-2">Mon - Thu</span>
              <span class="text-theme-muted">11:00 AM - 10:00 PM</span>
            </div>
            <div>
              <span class="block text-theme-orange font-bold mb-2">Fri - Sat</span>
              <span class="text-theme-muted">11:00 AM - 12:00 AM</span>
            </div>
            <div>
              <span class="block text-theme-orange font-bold mb-2">Sunday</span>
              <span class="text-theme-muted">12:00 PM - 10:00 PM</span>
            </div>
            <div>
              <span class="block text-theme-orange font-bold mb-2">Location</span>
              <span class="text-theme-muted">Victoria Island, Lagos</span>
            </div>
          </div>
        </div>
      </section>
    </main>

    <TheFooter />
  </div>
</template>
