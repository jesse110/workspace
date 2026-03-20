<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { api, formatCny, type Order } from '../api'

const props = defineProps<{ id: string }>()
const order = ref<Order | null>(null)
const error = ref<string | null>(null)

async function load() {
  error.value = null
  order.value = await api.getOrder(Number(props.id))
}

onMounted(() => void load())
</script>

<template>
  <section class="stack">
    <div class="row2">
      <h2>订单详情</h2>
      <router-link class="btn secondary" to="/books">继续逛</router-link>
    </div>
    <p v-if="error" style="color:#b00020;">{{ error }}</p>
    <div v-if="order" class="stack">
      <div class="card stack">
        <div class="row2">
          <div class="muted">订单号</div>
          <div>#{{ order.id }}</div>
        </div>
        <div class="row2">
          <div class="muted">状态</div>
          <div>{{ order.status }}</div>
        </div>
        <div class="row2">
          <div class="muted">金额</div>
          <div class="price">{{ formatCny(order.totalCents) }}</div>
        </div>
      </div>

      <div class="card stack">
        <div v-for="it in order.items" :key="it.id" class="row2">
          <div>{{ it.title }} <span class="muted">× {{ it.quantity }}</span></div>
          <div class="price">{{ formatCny(it.unitPriceCents * it.quantity) }}</div>
        </div>
      </div>

      <router-link v-if="order.status !== 'PAID'" class="btn" :to="`/pay/${order.id}`">去支付</router-link>
    </div>
    <div v-else class="card muted">加载中…</div>
  </section>
</template>

