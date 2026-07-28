<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  label: String,
  value: String
})

const displayValue = ref(0)

onMounted(() => {
  const endValue = parseInt(props.value.replace(/[^0-9.]/g, ''))
  if (isNaN(endValue)) {
    displayValue.value = props.value
    return
  }
  
  let start = 0
  const duration = 2000
  const increment = endValue / (duration / 16)
  
  const timer = setInterval(() => {
    start += increment
    if (start >= endValue) {
      displayValue.value = endValue
      clearInterval(timer)
    } else {
      displayValue.value = Math.floor(start)
    }
  }, 16)
})
</script>

<template>
  <div class="text-center space-y-3 group cursor-default">
    <p class="text-5xl md:text-6xl font-black text-gray-800 tracking-tighter group-hover:text-primary transition-all duration-500 hover:scale-105">
      {{ displayValue }}{{ value.replace(/[0-9.]/g, '') }}
    </p>
    <p class="text-[10px] font-black text-gray-400 uppercase tracking-[0.5em] group-hover:tracking-[0.7em] transition-all duration-500">
      {{ label }}
    </p>
  </div>
</template>
