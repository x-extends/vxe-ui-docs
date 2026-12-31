<template>
  <div>
    <vxe-switch v-model="val1" loading></vxe-switch>
    <vxe-switch v-model="val2" loading></vxe-switch>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(true)
const val2 = ref(false)
</script>
