<template>
  <div>
    <vxe-progress v-model="val1" @click="clickEvent"></vxe-progress>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeProgressDefines } from 'vxe-pc-ui'

const val1 = ref(40)

const clickEvent = (params: VxeProgressDefines.ClickEventParams) => {
  VxeUI.modal.message({ content: `当前进度：${params.percentage}%`, status: 'info' })
}
</script>
