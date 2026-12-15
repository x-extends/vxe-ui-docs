<template>
  <div>
    <vxe-password-input v-model="val1" placeholder="左对齐" width="300" float-content="6-12为字母或数字" float-align="left"></vxe-password-input>
    <vxe-password-input v-model="val2" placeholder="居中对齐" width="300" float-content="6-12为字母或数字" float-align="center"></vxe-password-input>
    <vxe-password-input v-model="val3" placeholder="右对齐" width="300" float-content="6-12为字母或数字" float-align="right"></vxe-password-input>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref('')
const val2 = ref('')
const val3 = ref('')
</script>
