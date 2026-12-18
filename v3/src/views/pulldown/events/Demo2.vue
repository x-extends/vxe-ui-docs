<template>
  <div>
    <vxe-pulldown v-model="showPull" :options="pullOptions" :popup-config="{ trigger: 'click' }" show-popup-shadow @visible-change="visibleChangeEvent" @option-click="optionClickEvent">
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
    visibleChangeEvent ({ visible }) {
      VxeUI.modal.message({
        content: visible ? '面板已展开' : '面板已隐藏',
        status: 'info'
      })
    },
    optionClickEvent ({ option }) {
      VxeUI.modal.message({
        content: `触发了 option-click 事件，点击了${option.value}`,
        status: 'success'
      })
    }
  }
})
</script>
