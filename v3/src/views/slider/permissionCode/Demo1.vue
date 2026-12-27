<template>
  <div>
    <vxe-slider v-model="val1" permission-code="HomePage" title="有权限"></vxe-slider>
    <vxe-slider v-model="val2" permission-code="AddUserBtn1" title="权限被禁用"></vxe-slider>
    <vxe-slider v-model="val3" permission-code="UserDownloadPage" title="无权限显示"></vxe-slider>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 10,
      val2: 30,
      val3: 50
    }
  }
})
</script>
