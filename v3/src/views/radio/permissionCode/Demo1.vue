<template>
  <div>
    <vxe-radio v-model="val1" checked-value="1" permission-code="HomePage">选项1</vxe-radio>
    <vxe-radio v-model="val2" checked-value="2" permission-code="UserManagePage">选项2</vxe-radio>
    <vxe-radio v-model="val3" checked-value="3" permission-code="UserDownloadPage">选项3（无权限显示）</vxe-radio>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: '1',
      val2: '2',
      val3: '3'
    }
  }
})
</script>
