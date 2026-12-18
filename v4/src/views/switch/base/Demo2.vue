<template>
  <div>
    <vxe-switch v-model="val1" readonly></vxe-switch>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(true)
</script>
