<template>
  <div>
    <vxe-number-input v-model="val1" placeholder="请输入数字" permission-code="HomePage" title="有权限"></vxe-number-input>
    <vxe-number-input v-model="val2" placeholder="请输入数字" permission-code="AddUserBtn1" title="权限被禁用"></vxe-number-input>
    <vxe-number-input v-model="val3" placeholder="请输入数字" permission-code="UserDownloadPage" title="无权限显示"></vxe-number-input>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: null,
      val2: null,
      val3: null
    }
  }
})
</script>
