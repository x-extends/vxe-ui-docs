<template>
  <div>
    <div class="transfer-wrapper">
      <vxe-pulldown v-model="show1" :options="pullOptions" :popup-config="{ trigger: 'click' }" show-popup-shadow>
        <template #default>
          <vxe-button mode="text">未开启元素挂载</vxe-button>
          <vxe-icon name="arrow-down"></vxe-icon>
        </template>
      </vxe-pulldown>
    </div>
    <div class="transfer-wrapper">
      <vxe-pulldown v-model="show2" :options="pullOptions" :popup-config="{ trigger: 'click' }" transfer show-popup-shadow>
        <template #default>
          <vxe-button mode="text">开启元素挂载</vxe-button>
          <vxe-icon name="arrow-down"></vxe-icon>
        </template>
      </vxe-pulldown>
    </div>
    <p class="transfer-tip">面板被容器裁剪时，开启元素挂载可将面板插入 body 内完整显示</p>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxePulldownPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const pullOptions: VxePulldownPropTypes.Options = [
      { label: '选项1', value: '1' },
      { label: '选项2', value: '2' },
      { label: '选项3', value: '3' }
    ]

    return {
      pullOptions,
      show1: false,
      show2: false
    }
  }
})
</script>

<style lang="scss" scoped>
.transfer-wrapper {
  display: inline-block;
  overflow: hidden;
  height: 28px;
  margin-right: 16px;
}
.transfer-tip {
  margin-top: 8px;
  color: #999;
}
</style>
