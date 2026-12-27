<template>
  <div>
    <vxe-icon-picker v-model="val1" permission-code="HomePage" title="有权限"></vxe-icon-picker>
    <vxe-icon-picker v-model="val2" permission-code="AddUserBtn1" title="权限被禁用"></vxe-icon-picker>
    <vxe-icon-picker v-model="val3" permission-code="UserDownloadPage" title="无权限显示"></vxe-icon-picker>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 'vxe-icon-home',
      val2: 'vxe-icon-home',
      val3: 'vxe-icon-home'
    }
  }
})
</script>
