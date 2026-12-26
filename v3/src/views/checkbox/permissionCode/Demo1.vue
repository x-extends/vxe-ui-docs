<template>
  <div>
    <vxe-checkbox v-model="val1" permission-code="HomePage">选项1</vxe-checkbox>
    <vxe-checkbox v-model="val2" permission-code="UserManagePage">选项2</vxe-checkbox>
    <vxe-checkbox v-model="val3" permission-code="UserDownloadPage">选项3（无权限显示）</vxe-checkbox>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: true,
      val2: false,
      val3: false
    }
  }
})
</script>
