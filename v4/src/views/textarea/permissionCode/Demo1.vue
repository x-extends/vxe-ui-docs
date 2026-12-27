<template>
  <div>
    <vxe-textarea v-model="val1" placeholder="请输入内容" permission-code="HomePage" title="有权限"></vxe-textarea>
    <vxe-textarea v-model="val2" placeholder="请输入内容" permission-code="AddUserBtn1" title="权限被禁用"></vxe-textarea>
    <vxe-textarea v-model="val3" placeholder="请输入内容" permission-code="UserDownloadPage" title="无权限显示"></vxe-textarea>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref('')
const val2 = ref('')
const val3 = ref('')
</script>
