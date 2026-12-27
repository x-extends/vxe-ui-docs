<template>
  <div>
    <vxe-switch v-model="val1" permission-code="HomePage" title="有权限"></vxe-switch>
    <vxe-switch v-model="val2" permission-code="AddUserBtn1" title="权限被禁用"></vxe-switch>
    <vxe-switch v-model="val3" permission-code="UserDownloadPage" title="无权限显示"></vxe-switch>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(true)
const val2 = ref(false)
const val3 = ref(false)
</script>
