<template>
  <div>
    <vxe-progress v-model="val1" color="#722ed1"></vxe-progress>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(60)
</script>
