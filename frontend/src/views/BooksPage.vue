<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { api, formatCny, type Book } from '../api'

const books = ref<Book[]>([])
const error = ref<string | null>(null)
const busyId = ref<number | null>(null)

async function load() {
  error.value = null
  books.value = await api.listBooks()
}

async function addToCart(bookId: number) {
  try {
    busyId.value = bookId
    await api.addCartItem(bookId, 1)
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    busyId.value = null
  }
}

onMounted(() => {
  void load()
})
</script>

<template>
  <section class="stack">
    <div class="row2">
      <h2>图书</h2>
      <button class="btn secondary" @click="load">刷新</button>
    </div>
    <p v-if="error" style="color: #b00020;">{{ error }}</p>
    <div class="grid">
      <article v-for="b in books" :key="b.id" class="card stack">
        <router-link :to="`/books/${b.id}`">
          <img class="img" :src="b.coverImageUrl ?? ''" :alt="b.title" />
        </router-link>
        <div class="stack" style="gap: 6px;">
          <router-link :to="`/books/${b.id}`" style="font-weight: 700;">{{ b.title }}</router-link>
          <div class="muted">{{ b.author }}</div>
          <div class="row2">
            <div class="price">{{ formatCny(b.priceCents) }}</div>
            <div class="muted">库存 {{ b.stock }}</div>
          </div>
        </div>
        <button class="btn" :disabled="b.stock <= 0 || busyId === b.id" @click="addToCart(b.id)">
          加入购物车
        </button>
      </article>
    </div>
  </section>
</template>

