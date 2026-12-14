<template>
  <div>
    <p>
      <vxe-button @click="tableWidth = '600px'">宽600px</vxe-button>
      <vxe-button @click="tableWidth = '700px'">宽700px</vxe-button>
      <vxe-button @click="tableWidth = '800px'">宽800px</vxe-button>
      <vxe-button @click="tableHeight = '300px'">高300px</vxe-button>
      <vxe-button @click="tableHeight = '500px'">高500px</vxe-button>
      <vxe-button @click="tableHeight = '800px'">高800px</vxe-button>
    </p>

    <div :style="{overflow: 'hidden', width: tableWidth, height: tableHeight}">
      <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      autoResize: true,
      showFooter: true,
      height: '100%',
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
        { field: 'seq', type: 'seq' },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 },
        { field: 'progress', title: '进度(%)', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 3 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 10 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 90 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-05', progress: 15 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 100 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 0 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 70 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 50 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 5 },
        { id: 10010, title: '上线部署', start: '2024-03-12', end: '2024-03-20', progress: 30 },
        { id: 10011, title: '用户验收', start: '2024-03-01', end: '2024-03-04', progress: 20 },
        { id: 10012, title: '性能优化', start: '2024-03-02', end: '2024-03-08', progress: 50 },
        { id: 10013, title: '安全审查', start: '2024-03-08', end: '2024-03-11', progress: 10 }
      ],
      footerData: [
        { seq: '和值', title: 35, progress: 290 }
      ]
    }

    const tableWidth = ''
    const tableHeight = '300px'

    return {
      ganttOptions,
      tableWidth,
      tableHeight
    }
  }
})
</script>
