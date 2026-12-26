<template>
  <div>
    <vxe-number-input v-model="val1" placeholder="请输入数字" permission-code="HomePage"></vxe-number-input>
    <vxe-number-input v-model="val2" placeholder="请输入数字" permission-code="UserManagePage"></vxe-number-input>
    <vxe-number-input v-model="val3" placeholder="请输入数字" permission-code="UserDownloadPage"></vxe-number-input>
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
