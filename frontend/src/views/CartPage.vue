<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { api, formatCny, type CartItem } from '../api'

const router = useRouter()
const items = ref<CartItem[]>([])
const error = ref<string | null>(null)
const busy = ref<number | null>(null)

const total = computed(() => items.value.reduce((s, it) => s + it.priceCents * it.quantity, 0))

async function load() {
  error.value = null
  items.value = await api.getCart()
}

async function updateQty(id: number, qty: number) {
  try {
    busy.value = id
    await api.updateCartItem(id, qty)
    await load()
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    busy.value = null
  }
}

async function remove(id: number) {
  try {
    busy.value = id
    await api.removeCartItem(id)
    await load()
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    busy.value = null
  }
}

async function goCheckout() {
  await router.push('/checkout')
}

onMounted(() => void load())
</script>

<template>
  <section class="stack">
    <div class="row2">
      <h2>购物车</h2>
      <button class="btn secondary" @click="load">刷新</button>
    </div>
    <p v-if="error" style="color: #b00020;">{{ error }}</p>

    <div v-if="items.length === 0" class="card muted">购物车为空。</div>

    <div v-else class="stack">
      <article v-for="it in items" :key="it.id" class="card" style="display:flex; gap:12px;">
        <img class="img" :src="it.coverImageUrl ?? ''" :alt="it.title" style="width:96px; aspect-ratio:5/7;" />
        <div class="stack" style="flex:1; gap:6px;">
          <div style="font-weight:700;">{{ it.title }}</div>
          <div class="muted">{{ formatCny(it.priceCents) }} × {{ it.quantity }}</div>
          <div class="row2" style="justify-content:flex-start;">
            <input
              class="input"
              type="number"
              min="1"
              :max="it.stock"
              :disabled="busy===it.id"
              :value="it.quantity"
              style="max-width: 120px;"
              @change="updateQty(it.id, Number(($event.target as HTMLInputElement).value))"
            />
            <button class="btn secondary" :disabled="busy===it.id" @click="remove(it.id)">移除</button>
          </div>
        </div>
        <div class="price">{{ formatCny(it.priceCents * it.quantity) }}</div>
      </article>

      <div class="card row2">
        <div class="muted">合计</div>
        <div class="price">{{ formatCny(total) }}</div>
      </div>

      <button class="btn" @click="goCheckout">去结算</button>
    </div>
  </section>
</template>

