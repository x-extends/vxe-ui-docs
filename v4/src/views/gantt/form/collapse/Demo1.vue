<template>
  <div>
    <vxe-gantt v-bind="ganttOptions" v-on="ganttEvents"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { VxeGanttProps, VxeGanttListeners } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
  showOverflow: true,
  border: true,
  height: 500,
  taskBarConfig: {
    showProgress: true,
    showContent: true
  },
  taskViewConfig: {
    tableStyle: {
      width: 480
    }
  },
  formConfig: {
    data: {
      title: '',
      start: '',
      end: ''
    },
    items: [
      { field: 'title', title: '任务名称', span: 8, itemRender: { name: 'VxeInput' } },
      { field: 'start', title: '开始时间', span: 8, itemRender: { name: 'VxeDatePicker' } },
      { field: 'end', title: '结束时间', span: 8, itemRender: { name: 'VxeDatePicker' } },
      { field: 'progress', title: '进度', span: 8, folding: true, itemRender: { name: 'VxeNumberInput' } },
      {
        span: 24,
        collapseNode: true,
        align: 'center',
        itemRender: {
          name: 'VxeButtonGroup',
          options: [
            { type: 'submit', content: '搜索', status: 'primary' },
            { type: 'reset', content: '重置' }
          ]
        }
      }
    ]
  },
  columns: [
    { type: 'seq', width: 70 },
    { field: 'title', title: '任务名称' },
    { field: 'start', title: '开始时间', width: 100 },
    { field: 'end', title: '结束时间', width: 100 }
  ],
  data: [
    { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 93 },
    { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 92 },
    { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 94 },
    { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 100 },
    { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 92 },
    { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 76 },
    { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 89 },
    { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 78 },
    { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 80 },
    { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 75 }
  ]
})

const ganttEvents: VxeGanttListeners = {
  formSubmit () {
    console.log('form submit')
  },
  formReset () {
    console.log('form reset')
  }
}
</script>
