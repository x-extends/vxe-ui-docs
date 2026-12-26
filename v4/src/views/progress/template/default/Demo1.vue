<template>
  <div>
    <vxe-progress v-model="val1">
      <template #default="{ percentage }">
        <span>已完成 {{ percentage }}%</span>
      </template>
    </vxe-progress>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(55)
</script>
