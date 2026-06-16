<template>
  <div class="desktop-root">

    <div v-if="IsLoggedIn">
      <ChatPage />
    </div>
    <div v-else>
      <RegisterPage />
    </div>
  </div>
</template>

<script setup lang="ts">
import "./desktop/assets/styles.css"
import RegisterPage from "./desktop/components/reg.vue"
import ChatPage from "./desktop/components/chat.vue"
import { } from "../auth/firebase.ts"

let IsLoggedIn = false
</script>
