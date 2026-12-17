<template>
  <div>
    <div>
      <vxe-switch v-model="showClose"></vxe-switch>
    </div>
    <vxe-alert title="标题" :show-close="showClose">
      显示关闭按钮
    </vxe-alert>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const showClose = ref(true)
</script>
