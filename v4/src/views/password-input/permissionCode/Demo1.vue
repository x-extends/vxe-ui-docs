<template>
  <div>
    <vxe-password-input v-model="pawd1" placeholder="请输入密码" permission-code="HomePage" title="有权限"></vxe-password-input>
    <vxe-password-input v-model="pawd2" placeholder="请输入密码" permission-code="AddUserBtn1" title="权限被禁用"></vxe-password-input>
    <vxe-password-input v-model="pawd3" placeholder="请输入密码" permission-code="UserDownloadPage" title="无权限显示"></vxe-password-input>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const pawd1 = ref('abc123456')
const pawd2 = ref('abc123456')
const pawd3 = ref('abc123456')
</script>
