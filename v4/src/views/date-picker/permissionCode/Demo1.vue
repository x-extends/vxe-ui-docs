<template>
  <div>
    <vxe-date-picker v-model="val1" placeholder="选择日期" permission-code="HomePage"></vxe-date-picker>
    <vxe-date-picker v-model="val2" placeholder="选择日期" permission-code="UserManagePage"></vxe-date-picker>
    <vxe-date-picker v-model="val3" placeholder="选择日期" permission-code="UserDownloadPage"></vxe-date-picker>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref('2026-08-15')
const val2 = ref('2026-08-15')
const val3 = ref('2026-08-15')
</script>
