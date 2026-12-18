<template>
  <div class="page-wrapper">
    <vxe-layout-container>
      <vxe-layout-aside class="bg2" :width="200" :collapse-width="80" :collapse-config="collapseConfig" :collapsed="collapsed">
        <div style="height: 400px">菜单</div>
        <div style="height: 400px">菜单</div>
      </vxe-layout-aside>

      <vxe-layout-container vertical>
        <vxe-layout-body class="bg3">
          <vxe-button mode="text" status="error" @click="toggleAside">点击展开/收起左侧</vxe-button>
          <vxe-button mode="text" status="error" @click="toggleAnimation">切换折叠动画</vxe-button>
          <div style="height: 400px">内容</div>
          <div style="height: 400px">内容</div>
        </vxe-layout-body>
      </vxe-layout-container>
    </vxe-layout-container>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeLayoutAsidePropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const collapseConfig: VxeLayoutAsidePropTypes.CollapseConfig = { animation: true }
    return {
      collapsed: false,
      collapseConfig
    }
  },
  methods: {
    toggleAside () {
      this.collapsed = !this.collapsed
    },
    toggleAnimation () {
      this.collapseConfig = { animation: !this.collapseConfig.animation }
    }
  }
})
</script>

<style lang="scss" scoped>
.page-wrapper {
  height: 300px;
}
.bg2 {
  background-color: #c0dcf7;
}
.bg3 {
  background-color: #dfedfb;
}
</style>
