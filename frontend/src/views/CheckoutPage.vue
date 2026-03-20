<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { api, formatCny, type CartItem } from '../api'

const router = useRouter()
const items = ref<CartItem[]>([])
const error = ref<string | null>(null)
const busy = ref(false)

const total = computed(() => items.value.reduce((s, it) => s + it.priceCents * it.quantity, 0))

async function load() {
  items.value = await api.getCart()
}

async function createOrder() {
  try {
    busy.value = true
    const order = await api.createOrder()
    await router.push(`/pay/${order.id}`)
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    busy.value = false
  }
}

onMounted(() => void load())
</script>

<template>
  <section class="stack">
    <div class="row2">
      <h2>确认下单</h2>
      <router-link class="btn secondary" to="/cart">返回购物车</router-link>
    </div>
    <p v-if="error" style="color:#b00020;">{{ error }}</p>
    <div v-if="items.length === 0" class="card muted">购物车为空。</div>
    <div v-else class="stack">
      <div class="card stack">
        <div v-for="it in items" :key="it.id" class="row2">
          <div>{{ it.title }} <span class="muted">× {{ it.quantity }}</span></div>
          <div class="price">{{ formatCny(it.priceCents * it.quantity) }}</div>
        </div>
        <hr style="border:none;border-top:1px solid color-mix(in srgb, CanvasText 14%, transparent);width:100%;" />
        <div class="row2">
          <div class="muted">合计</div>
          <div class="price">{{ formatCny(total) }}</div>
        </div>
      </div>
      <button class="btn" :disabled="busy" @click="createOrder">提交订单并去支付</button>
      <p class="muted">下单后会扣减库存（演示用简单策略）。</p>
    </div>
  </section>
</template>

