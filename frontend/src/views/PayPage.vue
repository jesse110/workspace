<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { api, formatCny, type Order, type Payment } from '../api'

const props = defineProps<{ orderId: string }>()
const router = useRouter()

const order = ref<Order | null>(null)
const payment = ref<Payment | null>(null)
const channel = ref<'WECHAT' | 'ALIPAY' | 'BANK'>('WECHAT')
const error = ref<string | null>(null)
const busy = ref(false)
let timer: number | null = null

const canPay = computed(() => order.value && order.value.status !== 'PAID')

async function load() {
  order.value = await api.getOrder(Number(props.orderId))
}

async function startPayment() {
  try {
    busy.value = true
    error.value = null
    payment.value = await api.createPayment(Number(props.orderId), channel.value)
    poll()
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  } finally {
    busy.value = false
  }
}

function poll() {
  if (!payment.value) return
  if (timer) window.clearInterval(timer)
  timer = window.setInterval(async () => {
    if (!payment.value) return
    const p = await api.getPayment(payment.value.id)
    payment.value = { ...payment.value, ...p }
    if (p.status === 'SUCCESS') {
      if (timer) window.clearInterval(timer)
      await router.push(`/orders/${props.orderId}`)
    }
  }, 1000)
}

onMounted(() => void load())
onUnmounted(() => {
  if (timer) window.clearInterval(timer)
})
</script>

<template>
  <section class="stack">
    <div class="row2">
      <h2>支付</h2>
      <router-link class="btn secondary" :to="`/orders/${orderId}`">订单详情</router-link>
    </div>
    <p v-if="error" style="color:#b00020;">{{ error }}</p>

    <div v-if="order" class="card stack">
      <div class="row2">
        <div class="muted">订单号</div>
        <div>#{{ order.id }}</div>
      </div>
      <div class="row2">
        <div class="muted">金额</div>
        <div class="price">{{ formatCny(order.totalCents) }}</div>
      </div>
      <div class="row2">
        <div class="muted">状态</div>
        <div>{{ order.status }}</div>
      </div>
    </div>

    <div v-if="canPay" class="card stack">
      <div class="row2">
        <label class="muted" for="channel">支付渠道</label>
        <select id="channel" class="input" v-model="channel" style="max-width:220px;">
          <option value="WECHAT">微信</option>
          <option value="ALIPAY">支付宝</option>
          <option value="BANK">网银</option>
        </select>
      </div>
      <button class="btn" :disabled="busy" @click="startPayment">生成二维码</button>
    </div>

    <div v-if="payment" class="card stack">
      <div class="row2">
        <div class="muted">支付单</div>
        <div>#{{ payment.id }}（{{ payment.channel }} / {{ payment.status }}）</div>
      </div>
      <img v-if="payment.qrCodeDataUrl" :src="payment.qrCodeDataUrl" alt="支付二维码" style="width:280px; height:280px;" />
      <a v-if="payment.qrPayload" class="btn secondary" :href="payment.qrPayload" target="_blank" rel="noreferrer">
        打开模拟收银台（本地点击代替扫码）
      </a>
      <p class="muted">前端会轮询支付状态，成功后自动跳转订单详情。</p>
    </div>
  </section>
</template>

