<template>
  <div>
    <vxe-button status="primary" @click="loadColumConfig">更新列配置</vxe-button>
    <vxe-button status="primary" @click="loadColumData">更新列与数据</vxe-button>

    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      loading: false,
      columns: [],
      data: []
    }

    return {
      ganttOptions
    }
  },
  methods: {
    loadColumConfig  () {
      // 模拟后台接口
      this.ganttOptions.loading = true
      setTimeout(() => {
        this.ganttOptions.columns = [
          { type: 'seq', width: 70 },
          { field: 'title', title: '任务名称' },
          { field: 'responsibleBy', title: '负责人' }
        ]
        this.ganttOptions.data = []
        this.ganttOptions.loading = false
      }, 500)
    },
    loadColumData () {
      // 模拟后台接口
      this.ganttOptions.loading = true
      setTimeout(() => {
        this.ganttOptions.columns = [
          { type: 'seq', width: 70 },
          { field: 'title', title: '任务名称' }
        ]
        this.ganttOptions.data = [
          { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-04', progress: 10 },
          { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-03', end: '2024-03-08', progress: 17 },
          { id: 10003, title: '方案评审', responsibleBy: '产品经理', start: '2024-03-05', end: '2024-03-12', progress: 24 },
          { id: 10004, title: '方案设计', responsibleBy: '设计师', start: '2024-03-07', end: '2024-03-16', progress: 31 }
        ]
        this.ganttOptions.loading = false
      }, 500)
    }
  }
})
</script>
