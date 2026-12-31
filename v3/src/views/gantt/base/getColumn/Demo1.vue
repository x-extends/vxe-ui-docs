<template>
  <div>
    <vxe-button status="primary" @click="handleGetColumn">获取当前列</vxe-button>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'
import { VxeUI } from 'vxe-pc-ui'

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
      showFooter: true,
      height: 300,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-04', progress: 10 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-03', end: '2024-03-08', progress: 17 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', start: '2024-03-05', end: '2024-03-12', progress: 24 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', start: '2024-03-07', end: '2024-03-16', progress: 31 },
        { id: 10005, title: '界面设计', responsibleBy: '开发工程师', start: '2024-03-09', end: '2024-03-20', progress: 38 },
        { id: 10006, title: '前端实现', responsibleBy: '设计师', start: '2024-03-11', end: '2024-03-24', progress: 45 },
        { id: 10007, title: '后端实现', responsibleBy: '测试工程师', start: '2024-03-13', end: '2024-03-28', progress: 52 },
        { id: 10008, title: '接口联调', responsibleBy: '开发工程师', start: '2024-03-15', end: '2024-04-01', progress: 59 },
        { id: 10009, title: '测试用例编制', responsibleBy: '测试工程师', start: '2024-03-17', end: '2024-04-05', progress: 66 },
        { id: 10010, title: '功能测试', responsibleBy: '开发工程师', start: '2024-03-19', end: '2024-04-09', progress: 73 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    handleGetColumn () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        const tableColumn = $gantt.getColumns()
        console.log(tableColumn.map(conf => {
          return {
            title: conf.title,
            field: conf.field,
            type: conf.type,
            width: conf.width
          }
        }))
        VxeUI.modal.message({
          content: `共 ${tableColumn.length} 列`,
          status: 'success'
        })
      }
    }
  }
})
</script>
