<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';

// Wedding date: June 1, 2026, 4 PM Egypt time (Africa/Cairo, UTC+2)
const weddingDate = new Date('2026-06-01T16:00:00+02:00');

const now = ref(new Date());
let intervalId: ReturnType<typeof setInterval> | null = null;

const timeLeft = computed(() => {
  const diff = weddingDate.getTime() - now.value.getTime();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds };
});

const isExpired = computed(() => {
  return weddingDate.getTime() - now.value.getTime() <= 0;
});

onMounted(() => {
  intervalId = setInterval(() => {
    now.value = new Date();
  }, 1000);
});

onUnmounted(() => {
  if (intervalId) {
    clearInterval(intervalId);
  }
});
</script>

<template>
  <div
    class="countdown"
    role="timer"
    aria-live="polite"
    aria-label="Countdown to wedding"
  >
    <template v-if="!isExpired">
      <div class="countdown-item">
        <span class="countdown-value">{{ timeLeft.days }}</span>
        <span class="countdown-label">Days</span>
      </div>
      <div class="countdown-item">
        <span class="countdown-value">{{ String(timeLeft.hours).padStart(2, '0') }}</span>
        <span class="countdown-label">Hours</span>
      </div>
      <div class="countdown-item">
        <span class="countdown-value">{{ String(timeLeft.minutes).padStart(2, '0') }}</span>
        <span class="countdown-label">Minutes</span>
      </div>
      <div class="countdown-item">
        <span class="countdown-value">{{ String(timeLeft.seconds).padStart(2, '0') }}</span>
        <span class="countdown-label">Seconds</span>
      </div>
    </template>
    <template v-else>
      <p class="celebration-text">The celebration has begun!</p>
    </template>
  </div>
</template>

<style scoped>
.countdown {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 1rem;
  margin: 2rem 0;
}

@media (min-width: 768px) {
  .countdown {
    gap: 2rem;
  }
}

.countdown-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: clamp(3rem, 10vw, 5rem);
}

.countdown-value {
  font-size: 2.25rem;
  font-weight: 300;
  color: hsl(43, 50%, 59%); /* champagne/primary */
  line-height: 1;
  font-variant-numeric: tabular-nums;
  font-style: italic;
}

@media (min-width: 768px) {
  .countdown-value {
    font-size: 3.75rem;
  }
}

.countdown-label {
  font-size: 0.75rem;
  font-weight: 400;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: hsl(40, 10%, 60%); /* muted */
  margin-top: 0.5rem;
}

.celebration-text {
  font-size: 1.5rem;
  font-style: italic;
  color: hsl(43, 50%, 59%); /* champagne */
}
</style>
