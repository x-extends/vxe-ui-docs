<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  owner: string
  status: string
  startDate: string
  endDate: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      taskConfig: {
        startField: 'startDate',
        endField: 'endDate',
        progressField: 'progress'
      },
      columns: [
        { field: 'title', title: '任务名称' },
        { field: 'owner', title: '负责人', width: 100 },
        { field: 'status', title: '状态', width: 100 },
        { field: 'startDate', title: '开始时间', width: 100 },
        { field: 'endDate', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目立项', owner: '张伟', status: '进行中', startDate: '2024-03-01', endDate: '2024-03-04', progress: 3 },
        { id: 10002, title: '需求确认', owner: '李娜', status: '已完成', startDate: '2024-03-03', endDate: '2024-03-08', progress: 10 },
        { id: 10003, title: '方案设计', owner: '王强', status: '待处理', startDate: '2024-03-03', endDate: '2024-03-11', progress: 90 },
        { id: 10004, title: '方案评审', owner: '刘洋', status: '进行中', startDate: '2024-03-05 20:30:20', endDate: '2024-03-11 08:10:30', progress: 15 },
        { id: 10005, title: '界面设计', owner: '陈静', status: '已完成', startDate: '2024-03-08 10:30:00', endDate: '2024-03-15 09:30:00', progress: 100 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
