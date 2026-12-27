<template>
  <div>
    <p>
      <vxe-upload v-model="fileList1" permission-code="HomePage" title="有权限"></vxe-upload>
    </p>

    <p>
      <vxe-upload v-model="fileList2" permission-code="AddUserBtn1" title="权限被禁用"></vxe-upload>
    </p>

    <p>
      <vxe-upload v-model="fileList3" permission-code="UserDownloadPage" title="无权限显示"></vxe-upload>
    </p>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const fileList1 = ref([
  { name: 'fj577.jpg', url: 'https://vxeui.com/resource/img/fj577.jpg' }
])
const fileList2 = ref([
  { name: 'fj577.jpg', url: 'https://vxeui.com/resource/img/fj577.jpg' }
])
const fileList3 = ref([
  { name: 'fj577.jpg', url: 'https://vxeui.com/resource/img/fj577.jpg' }
])
</script>
