<template>
  <div>
    <p>
      <vxe-card title="标题" :loading="loading" :height="200" :width="300">
        <template #extra>
          <vxe-button mode="text" icon="vxe-icon-refresh" :loading="loading" @click="loadList()"></vxe-button>
        </template>

        <template #default>
          <div class="demo-item">内容1</div>
          <div class="demo-item">内容2</div>
          <div class="demo-item">内容3</div>
        </template>
      </vxe-card>
    </p>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const loading = ref(false)

const loadList = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 500)
}

loadList()
</script>

<style lang="scss" scoped>
.demo-item {
  padding: 8px 12px;
  margin-bottom: 8px;
  background-color: #dfedfb;
  &:last-child {
    margin-bottom: 0;
  }
}
</style>
