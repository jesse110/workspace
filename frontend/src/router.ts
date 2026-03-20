import { createRouter, createWebHistory } from 'vue-router'
import BooksPage from './views/BooksPage.vue'
import BookDetailPage from './views/BookDetailPage.vue'
import CartPage from './views/CartPage.vue'
import CheckoutPage from './views/CheckoutPage.vue'
import OrderDetailPage from './views/OrderDetailPage.vue'
import PayPage from './views/PayPage.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/books' },
    { path: '/books', component: BooksPage },
    { path: '/books/:id', component: BookDetailPage, props: true },
    { path: '/cart', component: CartPage },
    { path: '/checkout', component: CheckoutPage },
    { path: '/orders/:id', component: OrderDetailPage, props: true },
    { path: '/pay/:orderId', component: PayPage, props: true },
  ],
})

