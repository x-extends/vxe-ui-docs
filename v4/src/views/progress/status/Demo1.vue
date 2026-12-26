<template>
  <div>
    <vxe-progress v-model="val1" status="primary"></vxe-progress>
    <br />
    <vxe-progress v-model="val2" status="success"></vxe-progress>
    <br />
    <vxe-progress v-model="val3" status="info"></vxe-progress>
    <br />
    <vxe-progress v-model="val4" status="warning"></vxe-progress>
    <br />
    <vxe-progress v-model="val5" status="error"></vxe-progress>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(30)
const val2 = ref(45)
const val3 = ref(60)
const val4 = ref(75)
const val5 = ref(90)
</script>
