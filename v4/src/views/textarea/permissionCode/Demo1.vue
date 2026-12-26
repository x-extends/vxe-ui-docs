<template>
  <div>
    <vxe-textarea v-model="val1" placeholder="请输入内容" permission-code="HomePage"></vxe-textarea>
    <vxe-textarea v-model="val2" placeholder="请输入内容" permission-code="UserManagePage"></vxe-textarea>
    <vxe-textarea v-model="val3" placeholder="请输入内容" permission-code="UserDownloadPage"></vxe-textarea>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref('')
const val2 = ref('')
const val3 = ref('')
</script>
