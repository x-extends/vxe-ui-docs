<template>
  <div>
    <vxe-image-preview v-model="val1" permission-code="HomePage" :url-list="urlList" style="height: 300px"></vxe-image-preview>
    <vxe-image-preview v-model="val2" permission-code="UserManagePage" :url-list="urlList" style="height: 300px"></vxe-image-preview>
    <vxe-image-preview v-model="val3" permission-code="UserDownloadPage" :url-list="urlList" style="height: 300px"></vxe-image-preview>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(0)
const val2 = ref(0)
const val3 = ref(0)

const urlList = ref([
  'https://vxeui.com/resource/img/fj573.jpeg',
  'https://vxeui.com/resource/img/fj562.png',
  'https://vxeui.com/resource/img/fj187.jpg'
])
</script>
