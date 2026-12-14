<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
  border: true,
  loading: false,
  height: 400,
  showFooter: true,
  showOverflow: true,
  taskBarConfig: {
    showProgress: true,
    showContent: true
  },
  taskViewConfig: {
    tableStyle: {
      width: 480
    }
  },
  columns: [
    { type: 'seq', field: 'seq', width: 70 },
    { field: 'title', title: '任务名称' },
    { field: 'start', title: '开始时间', width: 100 },
    { field: 'end', title: '结束时间', width: 100 }
  ],
  data: [],
  footerData: [
    { seq: '合计', title: '-', start: '-', end: '-' },
    { seq: '平均', title: '-', start: '-', end: '-' }
  ]
})

// 模拟后端接口
const loadList = () => {
  ganttOptions.loading = true
  setTimeout(() => {
    ganttOptions.data = [
      { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 100 },
      { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 96 },
      { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 98 },
      { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 82 },
      { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 76 },
      { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 96 },
      { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 71 },
      { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 83 },
      { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 72 },
      { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 87 }
    ]
    ganttOptions.footerData = [
      { seq: '合计', title: '￥282', start: '456', end: '789' },
      { seq: '平均', title: '2.88 元', start: '411', end: '875' }
    ]
    ganttOptions.loading = false
  }, 3000)
}

loadList()
</script>
