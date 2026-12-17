<template>
  <div>
    <div style="display: flex;">
      <vxe-anchor :options="options" container="#www2"></vxe-anchor>
      <vxe-scrollbar view-id="www2" height="300">
        <div>内容</div>
        <div>内容</div>
        <div id="yyy1">菜单11111</div>
        <div>内容</div>
        <div>内容</div>
        <div id="yyy11">菜单1-1</div>
        <div>内容</div>
        <div id="yyy12">菜单1-2</div>
        <div>内容</div>
        <div>内容</div>
        <div id="yyy2">菜单2222</div>
        <div>内容</div>
        <div>内容</div>
        <div id="yyy3">菜单33333333333</div>
        <div>内容</div>
        <div id="yyy31">菜单3-1</div>
        <div>内容</div>
        <div>内容</div>
        <div id="yyy4">菜单4444444444</div>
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
    const options = [
      {
        href: '#yyy1',
        content: '菜单1',
        children: [
          { href: '#yyy11', content: '菜单1-1' },
          { href: '#yyy12', content: '菜单1-2' }
        ]
      },
      {
        href: '#yyy2',
        content: '菜单2'
      },
      {
        href: '#yyy3',
        content: '菜单3',
        children: [
          { href: '#yyy31', content: '菜单3-1' }
        ]
      },
      {
        href: '#yyy4',
        content: '菜单4'
      }
    ]

    return {
      options
    }
  }
})
</script>
