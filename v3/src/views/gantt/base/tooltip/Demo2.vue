<template>
  <div>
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
      height: 300,
      showFooter: true,
      rowConfig: {
        useKey: true
      },
      columnConfig: {
        useKey: true
      },
      headerTooltipConfig: {
        theme: 'dark',
        maxWidth: 200,
        maxHeight: 100
      },
      tooltipConfig: {
        theme: 'light',
        maxWidth: 400,
        maxHeight: 300
      },
      footerTooltipConfig: {
        theme: 'light',
        maxWidth: 200,
        maxHeight: 100
      },
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'title', title: 'NameNameNameNameNameNameNameNameNameNameNameNameNameName' },
        { field: 'responsibleBy', title: '负责人' }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-04', progress: 10 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-03', end: '2024-03-08', progress: 17 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', start: '2024-03-05', end: '2024-03-12', progress: 24 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', start: '2024-03-07', end: '2024-03-16', progress: 31 },
        { id: 10005, title: '界面设计', responsibleBy: '产品经理', start: '2024-03-09', end: '2024-03-20', progress: 38 },
        { id: 10006, title: '前端实现', responsibleBy: '开发工程师', start: '2024-03-11', end: '2024-03-24', progress: 45 },
        { id: 10007, title: '后端实现', responsibleBy: '测试工程师', start: '2024-03-13', end: '2024-03-28', progress: 52 },
        { id: 10008, title: '接口联调', responsibleBy: '开发工程师', start: '2024-03-15', end: '2024-04-01', progress: 59 }
      ],
      footerData: [
        { seq: '合计', role: '开发工程师开发工程师开发工程师p开发工程师开发工程师开发工程师开发工程师', age: 3 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
