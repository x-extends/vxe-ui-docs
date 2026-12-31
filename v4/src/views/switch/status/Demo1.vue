<template>
  <div>
    <vxe-switch v-model="val1" status="primary"></vxe-switch>
    <vxe-switch v-model="val2" status="success"></vxe-switch>
    <vxe-switch v-model="val3" status="info"></vxe-switch>
    <vxe-switch v-model="val4" status="warning"></vxe-switch>
    <vxe-switch v-model="val5" status="error"></vxe-switch>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(true)
const val2 = ref(true)
const val3 = ref(true)
const val4 = ref(true)
const val5 = ref(true)
</script>
