<template>
  <div>
    <vxe-button :options="downBtns" :popup-config="popupConfig">下拉按钮</vxe-button>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeButtonPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const downBtns: VxeButtonPropTypes.Options = [
      { name: '1', content: '下拉按钮1' },
      { name: '2', content: '下拉按钮2' },
      { name: '3', content: '下拉按钮3' }
    ]
    const popupConfig: VxeButtonPropTypes.PopupConfig = {
      placement: 'top',
      className: 'demo-dropdown-panel'
    }

    return {
      downBtns,
      popupConfig
    }
  }
})
</script>

<style lang="scss" scoped>
::v-deep(.demo-dropdown-panel) {
  min-width: 200px;
}
</style>
