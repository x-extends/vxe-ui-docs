<template>
  <div>
    <vxe-rate v-model="val1" show-text></vxe-rate>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(3)
</script>
