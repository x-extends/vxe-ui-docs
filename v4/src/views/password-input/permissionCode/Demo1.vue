<template>
  <div>
    <vxe-password-input v-model="pawd1" placeholder="请输入密码" permission-code="HomePage"></vxe-password-input>
    <vxe-password-input v-model="pawd2" placeholder="请输入密码" permission-code="UserManagePage"></vxe-password-input>
    <vxe-password-input v-model="pawd3" placeholder="请输入密码" permission-code="UserDownloadPage"></vxe-password-input>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const pawd1 = ref('abc123456')
const pawd2 = ref('abc123456')
const pawd3 = ref('abc123456')
</script>
