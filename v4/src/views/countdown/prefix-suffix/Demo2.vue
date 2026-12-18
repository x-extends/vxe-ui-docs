<template>
  <div>
    <vxe-countdown v-model="val1" :suffix-config="{ content: ' 秒后结束' }"></vxe-countdown>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(40000)
</script>
