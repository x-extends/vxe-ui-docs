<template>
  <div>
    <vxe-countdown v-model="val1" :prefix-config="{ icon: 'vxe-icon-time' }" :suffix-config="{ icon: 'vxe-icon-lightning' }"></vxe-countdown>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(40000)
</script>
