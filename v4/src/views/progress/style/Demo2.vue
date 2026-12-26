<template>
  <div>
    <vxe-progress v-model="val1" rail-color="#d9ecff"></vxe-progress>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(60)
</script>
