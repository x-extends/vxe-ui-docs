<template>
  <div>
    <vxe-switch v-model="val1"></vxe-switch>
    <vxe-switch v-model="val2"></vxe-switch>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(true)
const val2 = ref(false)
</script>
