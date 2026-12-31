<template>
  <div>
    <vxe-radio-group v-model="ganttOptions.headerAlign">
      <vxe-radio-button checked-value="left" content="居左"></vxe-radio-button>
      <vxe-radio-button checked-value="center" content="居中"></vxe-radio-button>
      <vxe-radio-button checked-value="right" content="居右"></vxe-radio-button>
    </vxe-radio-group>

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
      border: true,
      showFooter: true,
      headerAlign: 'left',
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-04', progress: 10 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-03', end: '2024-03-08', progress: 17 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', start: '2024-03-05', end: '2024-03-12', progress: 24 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', start: '2024-03-07', end: '2024-03-16', progress: 31 }
      ],
      footerData: [
        { title: '777', seq: '合计', start: '2024-03-09', end: '2024-03-20', progress: 38 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
