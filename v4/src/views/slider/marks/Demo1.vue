<template>
  <div>
    <vxe-slider v-model="val1" :marks="marks"></vxe-slider>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeSliderPropTypes } from 'vxe-pc-ui'

const val1 = ref(30)

const marks = reactive<VxeSliderPropTypes.Marks>({
  0: '0%',
  25: '25%',
  50: {
    label: '50%',
    style: {
      color: '#f56c6c'
    }
  },
  100: '100%'
})
</script>
