<template>
  <div>
    <vxe-slider v-model="val1" :marks="marks"></vxe-slider>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeSliderPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const marks: VxeSliderPropTypes.Marks = {
      0: '0%',
      25: '25%',
      50: {
        label: '50%',
        style: {
          color: '#f56c6c'
        }
      },
      100: '100%'
    }

    return {
      val1: 30,
      marks
    }
  }
})
</script>
