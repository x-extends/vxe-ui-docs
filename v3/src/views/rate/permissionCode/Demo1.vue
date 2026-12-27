<template>
  <div>
    <vxe-rate v-model="val1" permission-code="HomePage" title="有权限"></vxe-rate>
    <vxe-rate v-model="val2" permission-code="AddUserBtn1" title="权限被禁用"></vxe-rate>
    <vxe-rate v-model="val3" permission-code="UserDownloadPage" title="无权限显示"></vxe-rate>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 2,
      val2: 2,
      val3: 2
    }
  }
})
</script>
