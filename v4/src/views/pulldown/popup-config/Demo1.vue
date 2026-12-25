<template>
  <div>
    <vxe-pulldown v-model="show1" :popup-config="popupConfig" :options="pullOptions">
      <template #default>
        <vxe-button mode="text">点击触发</vxe-button>
        <vxe-icon name="arrow-down"></vxe-icon>
      </template>
    </vxe-pulldown>
    <vxe-pulldown ref="pulldown2Ref" v-model="show2" :popup-config="manualConfig" :options="pullOptions" show-popup-shadow>
      <template #default>
        <vxe-button mode="text">手动触发</vxe-button>
        <vxe-icon name="arrow-down"></vxe-icon>
      </template>
    </vxe-pulldown>
    <vxe-button style="margin-left: 16px;" mode="text" @click="toggleEvent">切换面板</vxe-button>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxePulldownPropTypes } from 'vxe-pc-ui'

const pullOptions = ref<VxePulldownPropTypes.Options>([
  { label: '选项1', value: '1' },
  { label: '选项2', value: '2' },
  { label: '选项3', value: '3' }
])

const popupConfig = ref<VxePulldownPropTypes.PopupConfig>({
  trigger: 'click',
  placement: 'bottom',
  className: 'demo-pulldown-popup'
})

const manualConfig = ref<VxePulldownPropTypes.PopupConfig>({
  trigger: 'manual',
  placement: 'bottom'
})

const pulldown2Ref = ref()

const show1 = ref(false)
const show2 = ref(false)

const toggleEvent = () => {
  pulldown2Ref.value.togglePanel()
}
</script>

<style lang="scss">
.demo-pulldown-popup {
  border: 1px solid #409eff;
}
</style>
