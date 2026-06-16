<template>
  <div class="desktop-root">
    <h1>Desktop Tridentch</h1>

    <div class="container">
      <h3>Halaman Daftar</h3>

      <form @submit.prevent="handleSubmit">
        <input v-model="email" type="email" placeholder="Surel" />
        <input v-model="password" type="password" placeholder="Kata sandi" />
        <button type="submit">Daftar</button>
      </form>
      Already have an account? <a href="#">Login here</a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import "../assets/styles.css"
import { } from "../../../auth/firebase.ts"

const email = ref("")
const password = ref("")

function handleSubmit() {
  alert("Tombol Daftar diklik!")
  console.log(email.value, password.value)
}
</script>
