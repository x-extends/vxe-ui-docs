<template>
  <div>
    <vxe-countdown v-model="val1" :prefix-config="{ content: '距离结束：' }"></vxe-countdown>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(40000)
</script>
