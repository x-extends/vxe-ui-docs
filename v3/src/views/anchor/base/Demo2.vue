<template>
  <div>
    <div style="display: flex;">
      <vxe-anchor container="#www2" @click="clickAnchor">
        <vxe-anchor-link href="#xxx21">菜单1</vxe-anchor-link>
        <vxe-anchor-link href="#xxx22">菜单2</vxe-anchor-link>
        <vxe-anchor-link href="#xxx23">菜单3</vxe-anchor-link>
        <vxe-anchor-link href="#xxx24">菜单4</vxe-anchor-link>
      </vxe-anchor>
      <vxe-scrollbar view-id="www2" height="300">
        <div>内容</div>
        <div>内容</div>
        <div id="xxx21">菜单11111</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容1</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div id="xxx22">菜单2222</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容2</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div id="xxx23">菜单33333333333</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容3</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div id="xxx24">菜单4444444444</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容4</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
        <div>内容</div>
      </vxe-scrollbar>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'

export default Vue.extend({
  methods: {
    clickAnchor (params: any) {
      VxeUI.modal.message({ content: `点击了链接 ${params.href}`, status: 'info' })
    }
  }
})
</script>
