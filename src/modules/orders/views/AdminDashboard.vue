<script setup lang="ts">
import { onMounted, ref } from "vue";
import type { Order } from "../types";
import { fetchAllOrders } from "../services/orderService";
import AdminAnalytics from "../components/AdminAnalytics.vue";

const orders = ref<Order[]>([]);
const loading = ref(true);

const loadData = async () => {
  loading.value = true;
  try {
    orders.value = await fetchAllOrders();
  } catch (e) {
    console.error("Failed to load orders:", e);
  } finally {
    loading.value = false;
  }
};

onMounted(loadData);
</script>

<template>
  <div class="page">
    <header class="page-header">
      <div>
        <h2>Dashboard Admin</h2>
        <p>Pantau statistik dan laporan pengiriman.</p>
      </div>
    </header>

    <p v-if="loading" class="info">Memuat data admin...</p>

    <AdminAnalytics v-else :orders="orders" />
  </div>
</template>

<style scoped>
.info {
  color: var(--c-text-soft);
}
</style>
