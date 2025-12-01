<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import Vapi from '@vapi-ai/web';
import NavBar from '../components/NavBar.vue';
import TheFooter from '../components/TheFooter.vue';

const VAPI_KEY = import.meta.env.VITE_VAPI_KEY;
const BARBING_ASSISTANT_ID = import.meta.env.VITE_BARBING_ASSISTANT_ID;

if (!VAPI_KEY) {
  console.warn('VAPI public key missing. Set VITE_VAPI_KEY in your .env');
}
if (!BARBING_ASSISTANT_ID) {
  console.warn('Barbing assistant id missing. Set VITE_BARBING_ASSISTANT_ID in your .env');
}

const vapi = new Vapi(VAPI_KEY || '');
const isCallActive = ref(false);
const status = ref('Ready to Connect');

// Mock Data
const services = [
  { name: 'Hair Cut', price: '$30', desc: 'Precision fade with hot towel finish' },
  { name: 'Beard Trim', price: '$15', desc: 'Razor line-up and oil treatment' },
  { name: 'Full Service', price: '$40', desc: 'Deep cleansing and exfoliation' },
  { name: 'The Executive', price: '$60', desc: 'Haircut, dye, shave, and massage' },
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
    status.value = "Connecting to Estaris AI...";
    try {
      await vapi.start(BARBING_ASSISTANT_ID);
      status.value = "Booking Assistant Active";
    } catch (e) {
      console.error(e);
      status.value = "Connection Failed";
    }
  }
};

onMounted(() => {
  vapi.on('call-start', () => { isCallActive.value = true; status.value = "Booking Assistant Active"; });
  vapi.on('call-end', () => { isCallActive.value = false; status.value = "Call Ended"; });
});
onUnmounted(() => { vapi.stop(); });
</script>

<template>
  <div class="flex flex-col min-h-screen bg-theme-dark">
    <NavBar />

    <main class="flex-grow">
      <section class="bg-theme-card py-16 px-6 text-center border-b border-theme-gold/20">
        <div class="max-w-2xl mx-auto">
          <span class="inline-block p-3 rounded-full bg-theme-gold/10 text-theme-gold mb-6 text-2xl">💈</span>
          <h1 class="font-serif text-4xl text-gray-700 mb-4">Book with Voice AI</h1>
          <p class="text-theme-muted mb-8">Skip the forms. Talk to our receptionist to secure your slot instantly.</p>

          <button
            @click="toggleCall"
            :class="['px-8 py-4 rounded-lg font-bold text-sm tracking-widest transition-all uppercase flex items-center justify-center gap-3 mx-auto shadow-lg',
            isCallActive ? 'bg-red-900 text-gray-600 hover:bg-red-800' : 'bg-theme-gold text-theme-dark hover:bg-white']"
          >
            <span v-if="!isCallActive">📞 Call to Book</span>
            <span v-else>🛑 End Call</span>
          </button>
          <p class="mt-4 text-xs font-mono text-theme-muted uppercase">{{ status }}</p>
        </div>
      </section>

      <section class="py-20 px-6 max-w-4xl mx-auto">
        <h2 class="font-serif text-3xl text-center mb-12 text-theme-cream">Service Menu</h2>
        <div class="grid gap-6">
          <div v-for="svc in services" :key="svc.name" class="flex justify-between items-center p-6 border-b border-white/10 hover:bg-white/5 transition rounded-lg">
            <div>
              <h3 class="font-bold text-lg text-theme-cream">{{ svc.name }}</h3>
              <p class="text-sm text-theme-muted">{{ svc.desc }}</p>
            </div>
            <span class="font-serif text-xl text-theme-gold">{{ svc.price }}</span>
          </div>
        </div>
      </section>

      <section class="grid grid-cols-2 md:grid-cols-4 gap-1">
        <img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop" class="h-64 w-full object-cover" />
        <img src="../assets/barbing1.jpg" class="h-64 w-full object-cover" />
        <img src="../assets/barbing2.jpg" class="h-64 w-full object-cover" />
        <img src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=2070&auto=format&fit=crop" class="h-64 w-full object-cover" />
      </section>
    </main>

    <TheFooter />
  </div>
</template>
