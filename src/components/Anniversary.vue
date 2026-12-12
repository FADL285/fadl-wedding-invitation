<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { anniversary } from '../anniversary.js';

const status = ref(null);
let timer;
function refresh() {
  clearTimeout(timer);
  const now = new Date();
  status.value = anniversary(now);
  timer = setTimeout(refresh, 60000 - now.getTime() % 60000);
}
onMounted(() => {
  refresh();
  document.addEventListener('visibilitychange', refresh);
});
onUnmounted(() => {
  clearTimeout(timer);
  document.removeEventListener('visibilitychange', refresh);
});
</script>

<template>
  <div class="milestone">
    <template v-if="status">
      <p class="count">{{ status.days.toLocaleString('en-US') }}</p>
      <p class="label">{{ status.days === 1 ? 'day' : 'days' }} together</p>
      <p class="next" v-if="status.years">Happy anniversary ♡ {{ status.years }} {{ status.years === 1 ? 'year' : 'years' }} married</p>
      <p class="next" v-else>Our next anniversary · June 1, {{ status.next }}</p>
    </template>
    <p v-else class="next">Every June 1, we celebrate again.</p>
  </div>
</template>

<style scoped>
.milestone { min-height: 11rem; }
.count { font-size: clamp(5rem, 11vh, 8rem); line-height: 1; font-weight: 500; font-variant-numeric: lining-nums; }
.next { font-size: clamp(1.15rem, 3vw, 1.5rem); margin-top: 1.6rem; color: #f3d9c7; font-style: italic; }
@media (prefers-reduced-motion: no-preference) {
  .milestone { animation: rise 1s .75s backwards; }
}
</style>
