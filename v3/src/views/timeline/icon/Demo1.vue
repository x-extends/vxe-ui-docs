<template>
  <div>
    <vxe-timeline :options="dataList"></vxe-timeline>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    const dataList = [
      { title: '需求', content: '收集并确认需求', icon: 'vxe-icon-edit' },
      { title: '设计', content: '完成交互与视觉', icon: 'vxe-icon-setting' },
      { title: '开发', content: '编码与联调', icon: 'vxe-icon-comment' },
      { title: '测试', content: '功能与回归测试', icon: 'vxe-icon-check' },
      { title: '上线', content: '发布正式版本', icon: 'vxe-icon-send' }
    ]

    return {
      dataList
    }
  }
})
</script>
