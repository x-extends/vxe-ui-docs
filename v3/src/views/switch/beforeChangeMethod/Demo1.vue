<template>
  <div>
    <vxe-switch v-model="val1" :before-change-method="beforeChangeMethod"></vxe-switch>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeSwitchPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const beforeChangeMethod: VxeSwitchPropTypes.BeforeChangeMethod = ({ value }) => {
      return VxeUI.modal.confirm({
        content: value ? '请确认是否打开？' : '请确认是否关闭？'
      }).then(type => {
        if (type === 'confirm') {
          return true
        }
        return false
      })
    }

    return {
      val1: false,
      beforeChangeMethod
    }
  }
})
</script>
