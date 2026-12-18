<template>
  <div>
    <vxe-pulldown v-model="showPull" :options="pullOptions" :popup-config="{ trigger: 'click' }" show-popup-shadow @click="clickEvent" @show-panel="showPanelEvent" @hide-panel="hidePanelEvent">
      <template #default>
        <vxe-button mode="text">下拉按钮</vxe-button>
        <vxe-icon name="arrow-down"></vxe-icon>
      </template>
    </vxe-pulldown>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxePulldownPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const pullOptions: VxePulldownPropTypes.Options = [
      { label: '选项1', value: '1' },
      { label: '选项2', value: '2' },
      { label: '选项3', value: '3' }
    ]

    return {
      pullOptions,
      showPull: false
    }
  },
  methods: {
    clickEvent () {
      VxeUI.modal.message({
        content: '触发了 click 事件',
        status: 'info'
      })
    },
    showPanelEvent () {
      VxeUI.modal.message({
        content: '触发了 show-panel 事件',
        status: 'success'
      })
    },
    hidePanelEvent () {
      VxeUI.modal.message({
        content: '触发了 hide-panel 事件',
        status: 'warning'
      })
    }
  }
})
</script>
