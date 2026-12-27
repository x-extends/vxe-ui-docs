<template>
  <div>
    <vxe-icon-picker v-model="val1" permission-code="HomePage" title="有权限"></vxe-icon-picker>
    <vxe-icon-picker v-model="val2" permission-code="AddUserBtn1" title="权限被禁用"></vxe-icon-picker>
    <vxe-icon-picker v-model="val3" permission-code="UserDownloadPage" title="无权限显示"></vxe-icon-picker>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref('vxe-icon-home')
const val2 = ref('vxe-icon-home')
const val3 = ref('vxe-icon-home')
</script>
