<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const title = computed(() => (route.path.startsWith('/books') ? '图书商城' : 'Bookshop'))
</script>

<template>
  <div id="appShell">
    <header class="topbar">
      <div class="container row">
        <router-link class="brand" to="/books">{{ title }}</router-link>
        <nav class="nav">
          <router-link to="/books">图书</router-link>
          <router-link to="/cart">购物车</router-link>
        </nav>
      </div>
    </header>

    <main class="container">
      <router-view />
    </main>
  </div>
</template>
