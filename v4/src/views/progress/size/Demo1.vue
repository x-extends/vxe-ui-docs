<template>
  <div>
    <vxe-progress v-model="val1" size="xlarge"></vxe-progress>
    <br />
    <vxe-progress v-model="val2" size="large"></vxe-progress>
    <br />
    <vxe-progress v-model="val3"></vxe-progress>
    <br />
    <vxe-progress v-model="val4" size="medium"></vxe-progress>
    <br />
    <vxe-progress v-model="val5" size="small"></vxe-progress>
    <br />
    <vxe-progress v-model="val6" size="mini"></vxe-progress>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(90)
const val2 = ref(80)
const val3 = ref(70)
const val4 = ref(60)
const val5 = ref(50)
const val6 = ref(40)
</script>
