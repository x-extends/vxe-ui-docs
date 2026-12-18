<template>
  <div>
    <vxe-button ref="buttonRef" content="焦点按钮"></vxe-button>
    <div style="margin-top: 12px;">
      <vxe-button status="primary" content="聚焦" @click="focusEvent"></vxe-button>
      <vxe-button status="warning" content="失焦" @click="blurEvent"></vxe-button>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeButtonInstance } from 'vxe-pc-ui'

export default Vue.extend({
  methods: {
    focusEvent () {
      const $button = this.$refs.buttonRef as VxeButtonInstance
      if ($button) {
        $button.focus()
      }
    },
    blurEvent () {
      const $button = this.$refs.buttonRef as VxeButtonInstance
      if ($button) {
        $button.blur()
      }
    }
  }
})
</script>
