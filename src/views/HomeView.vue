<script setup>
import NavBar from '../components/NavBar.vue'
import TheFooter from '../components/TheFooter.vue'
</script>

<template>
  <div class="flex flex-col min-h-screen bg-theme-dark">
    <NavBar />

    <main class="flex-grow w-full">
      
      <header class="relative w-full py-12 md:py-24">
        <div class="max-w-7xl mx-auto px-6 w-full">
          
          <div class="flex flex-col md:flex-row items-center gap-12">
            
            <div class="w-full md:w-1/2 text-center md:text-left z-10">
              <p class="text-theme-gold uppercase tracking-[0.3em] text-sm font-bold mb-4">
                Welcome to
              </p>

              <h1 class="font-serif text-5xl md:text-7xl text-gray-800 mb-6 leading-tight">
                Estaris <br /><span class="italic text-theme-muted">Hospitality</span>
              </h1>

              <p class="text-gray-400 text-lg leading-relaxed max-w-lg mx-auto md:mx-0">
                Where luxury meets technology. Experience our world-class grooming and dining services in a space designed for modern comfort.
              </p>
            </div>

            <div class="w-full md:w-1/2 h-[500px] relative rounded-2xl overflow-hidden shadow-2xl border border-white/5">
              <img 
                src="../assets/homepageimg.jpg" 
                class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                alt="Hotel Lobby"
              />
              <div class="absolute inset-0 bg-theme-dark/20 mix-blend-multiply"></div>
            </div>

          </div>
        </div>
      </header>

      <section class="py-20 px-6 w-full">
        <div class="max-w-7xl mx-auto w-full">
          <div class="grid md:grid-cols-2 gap-8">
            
            <RouterLink to="/barbing" class="group relative h-[450px] rounded-2xl overflow-hidden shadow-2xl border border-white/5">
              <img src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Barber" />
              <div class="absolute inset-0 bg-gradient-to-t from-theme-dark via-theme-dark/50 to-transparent opacity-90"></div>
              
              <div class="absolute bottom-0 left-0 p-10">
                <span class="text-theme-gold text-xs font-bold tracking-widest uppercase mb-2 block">Service 01</span>
                <h3 class="font-serif text-4xl text-white mb-3">Estaris Grooming</h3>
                <p class="text-gray-300 mb-6 opacity-80 max-w-xs">Premium cuts, facials, and styling tailored to your profile.</p>
                <span class="inline-flex items-center text-white border-b border-theme-gold pb-1 font-bold uppercase tracking-widest text-xs group-hover:text-theme-gold transition-colors">
                  Book Appointment →
                </span>
              </div>
            </RouterLink>

            <RouterLink to="/restaurant" class="group relative h-[450px] rounded-2xl overflow-hidden shadow-2xl border border-white/5">
              <img src="../assets/restaurant-homepage.jpg" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Restaurant" />
              <div class="absolute inset-0 bg-gradient-to-t from-theme-dark via-theme-dark/50 to-transparent opacity-90"></div>
              
              <div class="absolute bottom-0 left-0 p-10">
                <span class="text-theme-orange text-xs font-bold tracking-widest uppercase mb-2 block">Service 02</span>
                <h3 class="font-serif text-4xl text-white mb-3">Estaris Cuisine</h3>
                <p class="text-gray-300 mb-6 opacity-80 max-w-xs">Fine dining, wines, and ambiance reservable via Voice AI.</p>
                <span class="inline-flex items-center text-white border-b border-theme-orange pb-1 font-bold uppercase tracking-widest text-xs group-hover:text-theme-orange transition-colors">
                  Reserve Table →
                </span>
              </div>
            </RouterLink>

          </div>
        </div>
      </section>

    </main>

    <TheFooter />
  </div>
</template>