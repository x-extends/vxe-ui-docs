<template>
  <div>
    <vxe-icon-picker v-model="val1" permission-code="HomePage"></vxe-icon-picker>
    <vxe-icon-picker v-model="val2" permission-code="UserManagePage"></vxe-icon-picker>
    <vxe-icon-picker v-model="val3" permission-code="UserDownloadPage"></vxe-icon-picker>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref('vxe-icon-home')
const val2 = ref('vxe-icon-home')
const val3 = ref('vxe-icon-home')
</script>
