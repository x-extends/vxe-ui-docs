<template>
  <div>
    <vxe-rate v-model="val1" @change="changeEvent"></vxe-rate>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeRateDefines } from 'vxe-pc-ui'

const val1 = ref(2)

const changeEvent = (params: VxeRateDefines.RateEventParams & { value: number }) => {
  VxeUI.modal.message({ content: `当前评分：${params.value}`, status: 'info' })
}
</script>
