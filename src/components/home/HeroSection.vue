<template>
  <div class="relative h-screen bg-cover bg-center bg-no-repeat" :style="{ backgroundImage: `url(${currentBackground})` }">
    <!-- Overlay -->
    <div class="absolute inset-0 hero-gradient"></div>

    <!-- Content -->
    <div class="relative z-10 flex items-center justify-center h-full text-center text-white">
      <div class="max-w-4xl mx-auto px-4 animate-fade-in">
        <h1 class="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
          {{ heroTitle }}
        </h1>
        <p class="text-xl md:text-2xl mb-8 font-light max-w-2xl mx-auto">
          {{ heroSubtitle }}
        </p>
        <button
          @click="navigateToShop"
          class="bg-white text-black px-8 py-4 text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 active:scale-95 rounded-sm"
        >
          {{ ctaText }}
        </button>
      </div>
    </div>

    <!-- Background Image Indicators -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
      <div class="flex space-x-2">
        <button
          v-for="(image, index) in backgroundImages"
          :key="index"
          @click="setBackground(index)"
          :class="[
            'w-3 h-3 rounded-full transition-all duration-300',
            currentBackgroundIndex === index ? 'bg-white' : 'bg-white/50 hover:bg-white/70'
          ]"
        ></button>
      </div>
    </div>

    <!-- Scroll Down Indicator -->
    <div class="absolute bottom-8 right-8 z-20 animate-bounce">
      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
      </svg>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Hero content
const heroTitle = ref('FASHION ON THE RISE')
const heroSubtitle = ref('Elevate your style with our latest streetwear collection')
const ctaText = ref('SHOP NOW')

// Background images
const backgroundImages = ref([
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  'https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80'
])

const currentBackgroundIndex = ref(0)
const currentBackground = ref(backgroundImages.value[0])

// Auto-rotate background images
let intervalId = null

const setBackground = (index) => {
  currentBackgroundIndex.value = index
  currentBackground.value = backgroundImages.value[index]
}

const nextBackground = () => {
  const nextIndex = (currentBackgroundIndex.value + 1) % backgroundImages.value.length
  setBackground(nextIndex)
}

const navigateToShop = () => {
  router.push('/shop')
}

onMounted(() => {
  // Auto-rotate every 5 seconds
  intervalId = setInterval(nextBackground, 5000)
})

onUnmounted(() => {
  if (intervalId) {
    clearInterval(intervalId)
  }
})
</script>

<style scoped>
.hero-gradient {
  background: linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%);
}

.animate-fade-in {
  animation: fadeInUp 1s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Ensure text is always readable */
h1, p {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}
</style>