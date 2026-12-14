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
  name: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      taskBarConfig: {
        barStyle ({ row }) {
          if (row.progress < 10) {
            return {
              bgColor: '#fd9393'
            }
          }
          if (row.progress < 30) {
            return {
              bgColor: '#fad06c'
            }
          }
          if (row.progress < 80) {
            return {
              bgColor: '#65c16f'
            }
          }
          return {
            bgColor: '#4aeaf2'
          }
        }
      },
      columns: [
        { field: 'name', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, name: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 3 },
        { id: 10002, name: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 10 },
        { id: 10003, name: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 90 },
        { id: 10004, name: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 15 },
        { id: 10005, name: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 100 },
        { id: 10006, name: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 5 },
        { id: 10007, name: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 70 },
        { id: 10008, name: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 50 },
        { id: 10009, name: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 5 },
        { id: 10010, name: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 10 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
