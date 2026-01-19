<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISS_KEY = 'pwa-install-dismissed';
const DISMISS_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days in ms

const deferredPrompt = ref<BeforeInstallPromptEvent | null>(null);
const showBanner = ref(false);
const isIOS = ref(false);
const isStandalone = ref(false);
const showIOSInstructions = ref(false);

const shouldShowBanner = computed(() => {
  if (isStandalone.value) return false;
  if (deferredPrompt.value) return showBanner.value;
  if (isIOS.value) return showBanner.value;
  return false;
});

function isDismissed(): boolean {
  const dismissed = localStorage.getItem(DISMISS_KEY);
  if (!dismissed) return false;

  const dismissedTime = parseInt(dismissed, 10);
  if (Date.now() - dismissedTime > DISMISS_DURATION) {
    localStorage.removeItem(DISMISS_KEY);
    return false;
  }
  return true;
}

function setDismissed(): void {
  localStorage.setItem(DISMISS_KEY, Date.now().toString());
}

function handleBeforeInstallPrompt(e: Event): void {
  e.preventDefault();
  deferredPrompt.value = e as BeforeInstallPromptEvent;

  if (!isDismissed()) {
    showBanner.value = true;
  }
}

async function installApp(): Promise<void> {
  if (!deferredPrompt.value) return;

  await deferredPrompt.value.prompt();
  const { outcome } = await deferredPrompt.value.userChoice;

  if (outcome === 'accepted') {
    showBanner.value = false;
  }

  deferredPrompt.value = null;
}

function dismissBanner(): void {
  showBanner.value = false;
  showIOSInstructions.value = false;
  setDismissed();
}

function toggleIOSInstructions(): void {
  showIOSInstructions.value = !showIOSInstructions.value;
}

onMounted(() => {
  // Check if already installed as standalone
  isStandalone.value = window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

  if (isStandalone.value) return;

  // Detect iOS
  const ua = window.navigator.userAgent;
  isIOS.value = /iPad|iPhone|iPod/.test(ua) && !(window as Window & { MSStream?: unknown }).MSStream;

  // Show iOS banner if not dismissed
  if (isIOS.value && !isDismissed()) {
    showBanner.value = true;
  }

  // Listen for install prompt (Chrome, Edge, etc.)
  window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

  // Hide banner when app is installed
  window.addEventListener('appinstalled', () => {
    showBanner.value = false;
    deferredPrompt.value = null;
  });
});

onUnmounted(() => {
  window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
});
</script>

<template>
  <Transition name="slide-up">
    <div
      v-if="shouldShowBanner"
      class="install-banner"
      role="complementary"
      aria-label="Install app prompt"
    >
      <div class="install-content">
        <div class="install-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 5v14M5 12l7-7 7 7" v-if="isIOS" />
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" v-else />
          </svg>
        </div>

        <div class="install-text">
          <p class="install-title">Add to Home Screen</p>
          <p class="install-description">
            Install this app for quick access to wedding details
          </p>
        </div>

        <div class="install-actions">
          <template v-if="isIOS">
            <button
              class="install-button"
              @click="toggleIOSInstructions"
              aria-expanded="showIOSInstructions"
            >
              How to Install
            </button>
          </template>
          <template v-else>
            <button
              class="install-button"
              @click="installApp"
            >
              Install
            </button>
          </template>
          <button
            class="dismiss-button"
            @click="dismissBanner"
            aria-label="Dismiss install prompt"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      <!-- iOS Instructions -->
      <Transition name="expand">
        <div v-if="isIOS && showIOSInstructions" class="ios-instructions">
          <ol>
            <li>
              Tap the <strong>Share</strong> button
              <svg class="inline-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                <polyline points="16 6 12 2 8 6" />
                <line x1="12" y1="2" x2="12" y2="15" />
              </svg>
              in Safari
            </li>
            <li>Scroll down and tap <strong>"Add to Home Screen"</strong></li>
            <li>Tap <strong>"Add"</strong> to install</li>
          </ol>
        </div>
      </Transition>
    </div>
  </Transition>
</template>

<style scoped>
.install-banner {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: linear-gradient(to top, hsl(240, 15%, 8%), hsl(240, 15%, 12%));
  border-top: 1px solid hsl(43, 50%, 59%, 0.2);
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.4);
  padding: 1rem;
}

@supports (padding-bottom: env(safe-area-inset-bottom)) {
  .install-banner {
    padding-bottom: calc(1rem + env(safe-area-inset-bottom));
  }
}

.install-content {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  max-width: 600px;
  margin: 0 auto;
}

.install-icon {
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: hsl(43, 50%, 59%, 0.15);
  border-radius: 0.5rem;
  color: hsl(43, 50%, 59%);
}

.install-icon svg {
  width: 1.25rem;
  height: 1.25rem;
}

.install-text {
  flex: 1;
  min-width: 0;
}

.install-title {
  font-size: 0.9375rem;
  font-weight: 500;
  color: hsl(40, 30%, 95%);
  margin: 0 0 0.125rem 0;
}

.install-description {
  font-size: 0.8125rem;
  color: hsl(40, 10%, 60%);
  margin: 0;
  line-height: 1.3;
}

.install-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.install-button {
  background: hsl(43, 50%, 59%);
  color: hsl(240, 15%, 8%);
  border: none;
  padding: 0.5rem 1rem;
  font-size: 0.8125rem;
  font-weight: 600;
  font-family: inherit;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.1s ease;
  white-space: nowrap;
}

.install-button:hover {
  background: hsl(43, 55%, 70%);
}

.install-button:active {
  transform: scale(0.97);
}

.dismiss-button {
  background: transparent;
  border: none;
  padding: 0.5rem;
  cursor: pointer;
  color: hsl(40, 10%, 60%);
  transition: color 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dismiss-button:hover {
  color: hsl(40, 30%, 95%);
}

.dismiss-button svg {
  width: 1.25rem;
  height: 1.25rem;
}

/* iOS Instructions */
.ios-instructions {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid hsl(43, 50%, 59%, 0.1);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.ios-instructions ol {
  margin: 0;
  padding-left: 1.25rem;
  font-size: 0.875rem;
  color: hsl(40, 30%, 95%);
}

.ios-instructions li {
  margin-bottom: 0.5rem;
  line-height: 1.5;
}

.ios-instructions li:last-child {
  margin-bottom: 0;
}

.ios-instructions strong {
  color: hsl(43, 50%, 59%);
}

.inline-icon {
  width: 1rem;
  height: 1rem;
  vertical-align: middle;
  margin: 0 0.125rem;
  color: hsl(43, 50%, 59%);
}

/* Transitions */
.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}

.expand-enter-active,
.expand-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
}

.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  max-height: 0;
  margin-top: 0;
  padding-top: 0;
}

.expand-enter-to,
.expand-leave-from {
  max-height: 200px;
}
</style>
