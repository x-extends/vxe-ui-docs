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

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeUI, VxePulldownPropTypes, VxePulldownEvents } from 'vxe-pc-ui'

const pullOptions = ref<VxePulldownPropTypes.Options>([
  { label: '选项1', value: '1' },
  { label: '选项2', value: '2' },
  { label: '选项3', value: '3' }
])

const show1 = ref(false)
const show2 = ref(false)

const visibleChangeEvent: VxePulldownEvents.VisibleChange = ({ visible }) => {
  VxeUI.modal.message({
    content: visible ? '面板已展开' : '面板已隐藏',
    status: 'info'
  })
}
</script>
