<template>
  <div class="bg-white overflow-hidden shadow rounded-lg">
    <div class="p-5">
      <div class="flex items-center">
        <div class="flex-shrink-0">
          <div class="w-12 h-12 rounded-md flex items-center justify-center text-2xl" :class="iconContainerClass">
            {{ icon }}
          </div>
        </div>
        <div class="ml-5 w-0 flex-1">
          <dl>
            <dt class="text-sm font-medium text-gray-500 truncate">
              {{ title }}
            </dt>
            <dd class="flex items-baseline">
              <div class="text-2xl font-semibold text-gray-900">
                {{ value }}
              </div>
              <div
                v-if="trend && trendValue"
                class="ml-2 flex items-baseline text-sm font-semibold"
                :class="trendClass"
              >
                <span v-if="trend === 'up'">↗</span>
                <span v-else-if="trend === 'down'">↘</span>
                <span v-else>→</span>
                {{ trendValue }}
                <span class="sr-only">
                  {{ trend === 'up' ? 'Increased' : trend === 'down' ? 'Decreased' : 'No change' }} by {{ trendValue }}
                </span>
              </div>
            </dd>
          </dl>
        </div>
      </div>
    </div>
    <div v-if="footer" class="bg-gray-50 px-5 py-3">
      <div class="text-sm">
        <a :href="footer.link" class="font-medium text-gray-700 hover:text-gray-900">
          {{ footer.text }}
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  trend: {
    type: String,
    validator: (value) => ['up', 'down', 'neutral'].includes(value),
    default: 'neutral'
  },
  trendValue: {
    type: String,
    default: ''
  },
  footer: {
    type: Object,
    default: null
  }
})

const iconContainerClass = computed(() => {
  const baseClasses = 'bg-opacity-20'
  switch (props.icon) {
    case '💰':
      return `bg-green-500 text-green-600 ${baseClasses}`
    case '📦':
      return `bg-blue-500 text-blue-600 ${baseClasses}`
    case '👕':
      return `bg-purple-500 text-purple-600 ${baseClasses}`
    case '👥':
      return `bg-indigo-500 text-indigo-600 ${baseClasses}`
    case '⭐':
      return `bg-yellow-500 text-yellow-600 ${baseClasses}`
    case '🔄':
      return `bg-gray-500 text-gray-600 ${baseClasses}`
    default:
      return `bg-gray-500 text-gray-600 ${baseClasses}`
  }
})

const trendClass = computed(() => {
  switch (props.trend) {
    case 'up':
      return 'text-green-600'
    case 'down':
      return 'text-red-600'
    default:
      return 'text-gray-500'
  }
})
</script>

<style scoped>
/* Custom animations for trend indicators */
.trend-up {
  animation: pulseGreen 2s infinite;
}

.trend-down {
  animation: pulseRed 2s infinite;
}

@keyframes pulseGreen {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

@keyframes pulseRed {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}
</style>
