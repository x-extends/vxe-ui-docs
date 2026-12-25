<template>
  <div>
    <vxe-pulldown v-model="show1" :options="pullOptions" :popup-config="{ trigger: 'click' }" show-popup-shadow @visible-change="visibleChangeEvent">
      <template #default>
        <vxe-button mode="text">未禁用</vxe-button>
        <vxe-icon name="arrow-down"></vxe-icon>
      </template>
    </vxe-pulldown>
    <vxe-pulldown v-model="show2" disabled :options="pullOptions" :popup-config="{ trigger: 'click' }" show-popup-shadow>
      <template #default>
        <vxe-button mode="text">已禁用</vxe-button>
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
      show1: false,
      show2: false
    }
  },
  methods: {
    visibleChangeEvent ({ visible }) {
      VxeUI.modal.message({
        content: visible ? '面板已展开' : '面板已隐藏',
        status: 'info'
      })
    }
  }
})
</script>
