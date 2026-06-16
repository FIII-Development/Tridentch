<script setup>
import { ref, onMounted } from "vue"
import { platform } from "@tauri-apps/plugin-os"

// 1. Import your custom device components
import MobileView from "./devices/mobile.vue"
import DesktopView from "./devices/desktop.vue"

const isMobile = ref(false)
const currentOs = ref("Detecting...")
const errorMsg = ref("")

onMounted(async () => {
  try {
    const currentPlatform = await platform()
    currentOs.value = currentPlatform

    // Check if the platform matches mobile operating systems
    isMobile.value = currentPlatform === "ios" || currentPlatform === "android"
  } catch (err) {
    console.error("Tauri OS plugin failed:", err)
    errorMsg.value =
      "Failed to communicate with Tauri core backend. Please ensure you are running this in a Tauri environment. Please do not cheat with the browser."
  }
})
</script>

<template>
  <div>
    <p v-if="errorMsg" style="color: red; padding: 20px">{{ errorMsg }}</p>

    <div v-else>
      <div v-if="isMobile">
        <MobileView />
      </div>

      <div v-else>
        <DesktopView />
      </div>
    </div>
  </div>
</template>
