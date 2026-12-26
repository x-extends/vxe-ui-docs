<template>
  <div>
    <vxe-textarea v-model="val1" placeholder="请输入内容" permission-code="HomePage"></vxe-textarea>
    <vxe-textarea v-model="val2" placeholder="请输入内容" permission-code="UserManagePage"></vxe-textarea>
    <vxe-textarea v-model="val3" placeholder="请输入内容" permission-code="UserDownloadPage"></vxe-textarea>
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
