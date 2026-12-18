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

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeUI, VxePulldownPropTypes, VxePulldownEvents } from 'vxe-pc-ui'

const pullOptions = ref<VxePulldownPropTypes.Options>([
  { label: '选项1', value: '1' },
  { label: '选项2', value: '2' },
  { label: '选项3', value: '3' }
])

const showPull = ref(false)

const clickEvent: VxePulldownEvents.Click = () => {
  VxeUI.modal.message({
    content: '触发了 click 事件',
    status: 'info'
  })
}

const showPanelEvent: VxePulldownEvents.ShowPanel = () => {
  VxeUI.modal.message({
    content: '触发了 show-panel 事件',
    status: 'success'
  })
}

const hidePanelEvent: VxePulldownEvents.HidePanel = () => {
  VxeUI.modal.message({
    content: '触发了 hide-panel 事件',
    status: 'warning'
  })
}
</script>
