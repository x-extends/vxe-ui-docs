<template>
  <div>
    <vxe-switch v-model="val1" permission-code="HomePage"></vxe-switch>
    <vxe-switch v-model="val2" permission-code="UserManagePage"></vxe-switch>
    <vxe-switch v-model="val3" permission-code="UserDownloadPage"></vxe-switch>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(true)
const val2 = ref(false)
const val3 = ref(false)
</script>
