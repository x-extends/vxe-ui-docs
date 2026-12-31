<template>
  <div>
    <vxe-icon-picker v-model="val1" size="xlarge"></vxe-icon-picker>
    <vxe-icon-picker v-model="val2" size="large"></vxe-icon-picker>
    <vxe-icon-picker v-model="val3"></vxe-icon-picker>
    <vxe-icon-picker v-model="val4" size="medium"></vxe-icon-picker>
    <vxe-icon-picker v-model="val5" size="small"></vxe-icon-picker>
    <vxe-icon-picker v-model="val6" size="mini"></vxe-icon-picker>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref('vxe-icon-home')
const val2 = ref('vxe-icon-home')
const val3 = ref('vxe-icon-home')
const val4 = ref('vxe-icon-home')
const val5 = ref('vxe-icon-home')
const val6 = ref('vxe-icon-home')
</script>
