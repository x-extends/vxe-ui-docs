<template>
  <div>
    <vxe-slider v-model="val1" permission-code="HomePage" title="有权限"></vxe-slider>
    <vxe-slider v-model="val2" permission-code="AddUserBtn1" title="权限被禁用"></vxe-slider>
    <vxe-slider v-model="val3" permission-code="UserDownloadPage" title="无权限显示"></vxe-slider>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(10)
const val2 = ref(30)
const val3 = ref(50)
</script>
