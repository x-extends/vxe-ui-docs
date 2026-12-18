<template>
  <div>
    <div style="margin-bottom: 8px;">当前激活：{{ activeHref }}</div>
    <div style="display: flex;">
      <vxe-anchor v-model="activeHref" container="#www4">
        <vxe-anchor-link href="#xxx41">菜单1</vxe-anchor-link>
        <vxe-anchor-link href="#xxx42">菜单2</vxe-anchor-link>
        <vxe-anchor-link href="#xxx43">菜单3</vxe-anchor-link>
        <vxe-anchor-link href="#xxx44">菜单4</vxe-anchor-link>
      </vxe-anchor>
      <vxe-scrollbar view-id="www4" height="300">
        <div>内容</div>
        <div>内容</div>
        <div id="xxx41">菜单11111</div>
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
        <div id="xxx42">菜单2222</div>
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
        <div id="xxx43">菜单33333333333</div>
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
        <div id="xxx44">菜单4444444444</div>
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

export default Vue.extend({
  data () {
    return {
      activeHref: '#xxx41'
    }
  }
})
</script>
