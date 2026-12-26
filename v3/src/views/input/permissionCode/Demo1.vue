<template>
  <div>
    <vxe-input v-model="val1" placeholder="请输入内容" permission-code="HomePage"></vxe-input>
    <vxe-input v-model="val2" placeholder="请输入内容" permission-code="UserManagePage"></vxe-input>
    <vxe-input v-model="val3" placeholder="请输入内容" permission-code="UserDownloadPage"></vxe-input>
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
