<template>
  <div class="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
    <div class="text-center space-y-6">
      <div class="w-24 h-24 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-2xl mx-auto flex items-center justify-center shadow-xl shadow-blue-900/40">
        <span class="text-4xl">💈</span>
      </div>
      
      <h1 class="text-3xl font-bold text-gray-600">Estaris Barbing Saloon</h1>
      <p class="text-slate-400 max-w-md">Ready to look your best? Tap the button below to speak with our AI receptionist to book your slot.</p>

      <button 
        @click="toggleCall"
        :class="[
          'px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg transform active:scale-95 flex items-center gap-3 mx-auto',
          isCallActive 
            ? 'bg-red-500 hover:bg-red-600 text-gray-700 shadow-red-900/30' 
            : 'bg-white hover:bg-gray-50 text-slate-900 shadow-white/10'
        ]"
      >
        <span v-if="!isCallActive" class="animate-pulse">📞</span>
        <span v-else>🛑</span>
        {{ isCallActive ? 'End Call' : 'Call Estaris AI' }}
      </button>

      <p v-if="status" class="text-xs font-mono text-slate-500 mt-4">{{ status }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import Vapi from '@vapi-ai/web';

// 1. Install dependency: npm install @vapi-ai/web
// 2. Get Public Key from Vapi Dashboard (Settings > API Keys)

const vapi = new Vapi('YOUR_VAPI_PUBLIC_KEY'); 
const isCallActive = ref(false);
const status = ref('Ready to connect');

const toggleCall = async () => {
  if (isCallActive.value) {
    vapi.stop();
  } else {
    status.value = "Connecting...";
    try {
      // 3. Get Assistant ID from Vapi Dashboard (Assistants > ID)
      await vapi.start('YOUR_ASSISTANT_ID'); 
    } catch (e) {
      console.error(e);
      status.value = "Connection failed";
    }
  }
};

onMounted(() => {
  vapi.on('call-start', () => {
    isCallActive.value = true;
    status.value = "Call in progress";
  });

  vapi.on('call-end', () => {
    isCallActive.value = false;
    status.value = "Call ended";
  });

  vapi.on('speech-start', () => {
    status.value = "Estaris is listening...";
  });
  
  vapi.on('error', (e) => {
    console.error(e);
    status.value = "Error occurred";
  });
});
</script>

<style>
/* Ensure Tailwind is installed for styles to work */
</style>