<template>
  <div>
    <vxe-input v-model="val1" placeholder="请输入内容" permission-code="HomePage" title="有权限"></vxe-input>
    <vxe-input v-model="val2" placeholder="请输入内容" permission-code="AddUserBtn1" title="权限被禁用"></vxe-input>
    <vxe-input v-model="val3" placeholder="请输入内容" permission-code="UserDownloadPage" title="无权限显示"></vxe-input>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: '',
      val2: '',
      val3: ''
    }
  }
})
</script>
