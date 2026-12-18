<template>
  <div style="height: 320px;">
    <div style="margin-top: 120px;">
      <vxe-pulldown v-model="show1" placement="bottom" :options="pullOptions" show-popup-shadow>
        <template #default>
          <vxe-button mode="text">下方展开</vxe-button>
          <vxe-icon name="arrow-down"></vxe-icon>
        </template>
      </vxe-pulldown>
    </div>
    <div style="position: absolute; top: 10px; left: 300px;">
      <vxe-pulldown v-model="show2" placement="top" :options="pullOptions" show-popup-shadow>
        <template #default>
          <vxe-button mode="text">上方展开</vxe-button>
          <vxe-icon name="arrow-up"></vxe-icon>
        </template>
      </vxe-pulldown>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxePulldownPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const pullOptions: VxePulldownPropTypes.Options = [
      { label: '选项1', value: '1' },
      { label: '选项2', value: '2' },
      { label: '选项3', value: '3' }
    ]

    return {
      pullOptions,
      show1: false,
      show2: false
    }
  }
})
</script>
