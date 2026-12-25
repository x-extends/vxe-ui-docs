<template>
  <div>
    <div style="margin-top: 200px;">
      <vxe-pulldown v-model="show1" :options="pullOptions" :popup-config="{ trigger: 'click', placement: 'bottom' }" show-popup-shadow>
        <template #default>
          <vxe-button mode="text">下方展开</vxe-button>
          <vxe-icon name="arrow-down"></vxe-icon>
        </template>
      </vxe-pulldown>
    </div>
    <div style="margin-top: 200px;">
      <vxe-pulldown v-model="show2" :options="pullOptions" :popup-config="{ trigger: 'click', placement: 'top' }" show-popup-shadow>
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
