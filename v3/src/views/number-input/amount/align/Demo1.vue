<template>
  <div>
    <div>
      <vxe-radio-group v-model="align">
        <vxe-radio-button checked-value="left" content="居左"></vxe-radio-button>
        <vxe-radio-button checked-value="center" content="居中"></vxe-radio-button>
        <vxe-radio-button checked-value="right" content="居右"></vxe-radio-button>
      </vxe-radio-group>
    </div>

    <vxe-number-input v-model="val1" type="amount" :align="align"></vxe-number-input>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeComponentAlignType } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const align: VxeComponentAlignType = 'left'

    return {
      val1: 123,
      align
    }
  }
})
</script>
