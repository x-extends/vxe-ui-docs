<template>
  <div>
    <vxe-progress v-model="val1" type="circle"></vxe-progress>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(50)
</script>
