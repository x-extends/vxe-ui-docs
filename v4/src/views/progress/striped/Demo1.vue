<template>
  <div>
    <vxe-progress v-model="val1" striped></vxe-progress>
    <br />
    <vxe-progress v-model="val2" striped animated></vxe-progress>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(40)
const val2 = ref(60)
</script>
