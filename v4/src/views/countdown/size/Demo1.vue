<template>
  <div>
    <vxe-countdown v-model="val1" size="xlarge"></vxe-countdown>
    <vxe-countdown v-model="val2" size="large"></vxe-countdown>
    <vxe-countdown v-model="val3"></vxe-countdown>
    <vxe-countdown v-model="val4" size="medium"></vxe-countdown>
    <vxe-countdown v-model="val5" size="small"></vxe-countdown>
    <vxe-countdown v-model="val6" size="mini"></vxe-countdown>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(20000)
const val2 = ref(30000)
const val3 = ref(40000)
const val4 = ref(50000)
const val5 = ref(60000)
const val6 = ref(70000)
</script>
