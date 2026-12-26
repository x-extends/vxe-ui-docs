<template>
  <div>
    <vxe-color-picker v-model="val1" permission-code="HomePage"></vxe-color-picker>
    <vxe-color-picker v-model="val2" permission-code="UserManagePage"></vxe-color-picker>
    <vxe-color-picker v-model="val3" permission-code="UserDownloadPage"></vxe-color-picker>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref('#5467D6')
const val2 = ref('#5467D6')
const val3 = ref('#5467D6')
</script>
