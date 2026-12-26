<template>
  <div>
    <vxe-progress v-model="val1" :width="240" :stroke-width="16" text-inside></vxe-progress>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(60)
</script>
