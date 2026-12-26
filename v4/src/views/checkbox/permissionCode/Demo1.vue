<template>
  <div>
    <vxe-checkbox v-model="val1" permission-code="HomePage">选项1</vxe-checkbox>
    <vxe-checkbox v-model="val2" permission-code="UserManagePage">选项2</vxe-checkbox>
    <vxe-checkbox v-model="val3" permission-code="UserDownloadPage">选项3（无权限显示）</vxe-checkbox>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(true)
const val2 = ref(false)
const val3 = ref(false)
</script>
