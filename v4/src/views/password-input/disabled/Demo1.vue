<template>
  <div>
    <vxe-switch v-model="isDisabled"></vxe-switch>
    <vxe-password-input v-model="val1" placeholder="禁用" :disabled="isDisabled"></vxe-password-input>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref('abc123456')
const isDisabled = ref(true)
</script>
