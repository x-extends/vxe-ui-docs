<template>
  <div>
    <p>
      <vxe-button status="primary" @click="handleRowGroup(['start'])">设置start分组</vxe-button>
      <vxe-button status="primary" @click="handleRowGroup(['title', 'start'])">设置title,start分组</vxe-button>
      <vxe-button @click="cancelRowGroup()">取消分组</vxe-button>
    </p>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'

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
      height: 500,
      showOverflow: true,
      aggregateConfig: {},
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
        { field: 'title', title: '任务名称', rowGroupNode: true },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 71 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 77 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 79 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 93 },
        { id: 10005, title: '需求调研', start: '2024-03-03', end: '2024-03-15', progress: 82 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 94 },
        { id: 10007, title: '项目启动', start: '2024-03-15', end: '2024-03-24', progress: 97 },
        { id: 10008, title: '原型评审', start: '2024-03-05', end: '2024-03-29', progress: 76 },
        { id: 10009, title: '产品设计', start: '2024-03-19', end: '2024-03-20', progress: 85 },
        { id: 10010, title: '产品设计', start: '2024-03-03', end: '2024-03-20', progress: 100 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    handleRowGroup (fields: string[]) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.setRowGroups(fields)
      }
    },
    cancelRowGroup () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.clearRowGroups()
      }
    }
  }
})
</script>
