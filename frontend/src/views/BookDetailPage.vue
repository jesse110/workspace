<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { api, formatCny, type Book } from '../api'

const props = defineProps<{ id: string }>()
const router = useRouter()
const book = ref<Book | null>(null)
const qty = ref(1)
const error = ref<string | null>(null)

async function load() {
  error.value = null
  book.value = await api.getBook(Number(props.id))
}

async function add() {
  if (!book.value) return
  try {
    await api.addCartItem(book.value.id, qty.value)
    await router.push('/cart')
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  }
}

onMounted(() => void load())
</script>

<template>
  <section v-if="book" class="stack">
    <div class="row2">
      <h2>{{ book.title }}</h2>
      <router-link class="btn secondary" to="/books">返回</router-link>
    </div>
    <p v-if="error" style="color: #b00020;">{{ error }}</p>
    <div class="card" style="display: grid; grid-template-columns: 240px 1fr; gap: 16px;">
      <img class="img" :src="book.coverImageUrl ?? ''" :alt="book.title" />
      <div class="stack">
        <div class="muted">作者：{{ book.author }}</div>
        <div class="price">{{ formatCny(book.priceCents) }}</div>
        <div class="muted">库存：{{ book.stock }}</div>
        <div class="row2">
          <input class="input" type="number" min="1" v-model.number="qty" style="max-width: 120px;" />
          <button class="btn" :disabled="book.stock <= 0" @click="add">加入购物车</button>
        </div>
        <p class="muted">提示：本项目为模拟支付演示，二维码扫码会进入“模拟收银台”。</p>
      </div>
    </div>
  </section>
  <section v-else class="stack">
    <h2>加载中…</h2>
  </section>
</template>

