<template>
  <div>
    <vxe-color-picker v-model="val1" size="xlarge"></vxe-color-picker>
    <vxe-color-picker v-model="val2" size="large"></vxe-color-picker>
    <vxe-color-picker v-model="val3"></vxe-color-picker>
    <vxe-color-picker v-model="val4" size="medium"></vxe-color-picker>
    <vxe-color-picker v-model="val5" size="small"></vxe-color-picker>
    <vxe-color-picker v-model="val6" size="mini"></vxe-color-picker>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref('rgb(255,0,0)')
const val2 = ref('rgba(255,0,0,1)')
const val3 = ref('rgb(255,0,0)')
const val4 = ref('rgba(255,0,0,1)')
const val5 = ref('#ff0000')
const val6 = ref('#ff0000')
</script>
