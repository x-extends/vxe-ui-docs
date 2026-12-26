<template>
  <div>
    <vxe-password-input v-model="pawd1" placeholder="请输入密码" permission-code="HomePage"></vxe-password-input>
    <vxe-password-input v-model="pawd2" placeholder="请输入密码" permission-code="UserManagePage"></vxe-password-input>
    <vxe-password-input v-model="pawd3" placeholder="请输入密码" permission-code="UserDownloadPage"></vxe-password-input>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      pawd1: 'abc123456',
      pawd2: 'abc123456',
      pawd3: 'abc123456'
    }
  }
})
</script>
