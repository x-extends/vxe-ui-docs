<template>
  <div>
    <vxe-rate v-model="val1" permission-code="HomePage"></vxe-rate>
    <vxe-rate v-model="val2" permission-code="UserManagePage"></vxe-rate>
    <vxe-rate v-model="val3" permission-code="UserDownloadPage"></vxe-rate>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(2)
const val2 = ref(2)
const val3 = ref(2)
</script>
