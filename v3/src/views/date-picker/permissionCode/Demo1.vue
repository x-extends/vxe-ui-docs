<template>
  <div>
    <vxe-date-picker v-model="val1" placeholder="选择日期" permission-code="HomePage" title="有权限"></vxe-date-picker>
    <vxe-date-picker v-model="val2" placeholder="选择日期" permission-code="AddUserBtn1" title="权限被禁用"></vxe-date-picker>
    <vxe-date-picker v-model="val3" placeholder="选择日期" permission-code="UserDownloadPage" title="无权限显示"></vxe-date-picker>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: '2026-08-15',
      val2: '2026-08-15',
      val3: '2026-08-15'
    }
  }
})
</script>
