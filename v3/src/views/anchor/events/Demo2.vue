<template>
  <div>
    <div style="display: flex;">
      <vxe-anchor container="#www5" @change="changeEvent">
        <vxe-anchor-link href="#xxx51">菜单1</vxe-anchor-link>
        <vxe-anchor-link href="#xxx52">菜单2</vxe-anchor-link>
        <vxe-anchor-link href="#xxx53">菜单3</vxe-anchor-link>
        <vxe-anchor-link href="#xxx54">菜单4</vxe-anchor-link>
      </vxe-anchor>
      <vxe-scrollbar view-id="www5" height="300">
        <div>内容</div>
        <div>内容</div>
        <div id="xxx51">菜单11111</div>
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
        <div id="xxx52">菜单2222</div>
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
        <div id="xxx53">菜单33333333333</div>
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
        <div id="xxx54">菜单4444444444</div>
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
    changeEvent () {
      VxeUI.modal.message({ content: '触发了 change 事件', status: 'info' })
    }
  }
})
</script>
