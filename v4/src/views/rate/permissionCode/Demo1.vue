<template>
  <div>
    <vxe-rate v-model="val1" permission-code="HomePage" title="有权限"></vxe-rate>
    <vxe-rate v-model="val2" permission-code="AddUserBtn1" title="权限被禁用"></vxe-rate>
    <vxe-rate v-model="val3" permission-code="UserDownloadPage" title="无权限显示"></vxe-rate>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(2)
const val2 = ref(2)
const val3 = ref(2)
</script>
