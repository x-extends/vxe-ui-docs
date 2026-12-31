<template>
  <div>
    <vxe-slider v-model="val1" show-tooltip :format-tooltip="formatTooltip"></vxe-slider>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeSliderPropTypes } from 'vxe-pc-ui'

const val1 = ref(40)

const formatTooltip: VxeSliderPropTypes.FormatTooltip = ({ value }) => `${value}%`
</script>
