<template>
  <div>
    <vxe-radio-group v-model="viewMode" @change="changeViewEvent">
      <vxe-radio-button checked-value="1" content="年视图"></vxe-radio-button>
      <vxe-radio-button checked-value="2" content="季度视图"></vxe-radio-button>
      <vxe-radio-button checked-value="3" content="月视图"></vxe-radio-button>
      <vxe-radio-button checked-value="4" content="周视图"></vxe-radio-button>
      <vxe-radio-button checked-value="5" content="日视图"></vxe-radio-button>
    </vxe-radio-group>

    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttProps, VxeGanttPropTypes } from 'vxe-gantt'

interface RowVO {
  id: number
  start: string
  end: string
  progress: number
  title: string
}
export default Vue.extend({
  data () {
    const viewMode = '1'

    const taskViewConfig: VxeGanttPropTypes.TaskViewConfig = {
      scales: ['year']
    }

    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      taskBarConfig: {
        showProgress: true,
        barStyle: {
          round: true,
          bgColor: '#f56565',
          completedBgColor: '#65c16f'
        }
      },
      taskConfig: {
        dateFormat: 'yyyy-MM-dds'
      },
      taskViewConfig,
      columns: [
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2023-08-01', end: '2024-11-15', progress: 100 },
        { id: 10002, title: '需求确认', start: '2024-01-03', end: '2024-03-08', progress: 78 },
        { id: 10003, title: '方案设计', start: '2024-05-03', end: '2024-07-11', progress: 72 },
        { id: 10004, title: '方案评审', start: '2024-04-05', end: '2024-06-11', progress: 82 },
        { id: 10005, title: '界面设计', start: '2024-07-08', end: '2024-08-15', progress: 86 },
        { id: 10006, title: '前端实现', start: '2024-08-10', end: '2024-11-21', progress: 99 },
        { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-08-24', progress: 75 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 80 },
        { id: 10009, title: '测试用例编制', start: '2025-01-19', end: '2025-03-18', progress: 85 },
        { id: 10010, title: '功能验收', start: '2024-12-12', end: '2025-02-10', progress: 99 }
      ]
    }

    return {
      ganttOptions,
      taskViewConfig,
      viewMode
    }
  },
  methods: {
    changeViewEvent () {
      switch (this.viewMode) {
        case '1':
          this.taskViewConfig.scales = ['year']
          break
        case '2':
          this.taskViewConfig.scales = ['year', 'quarter']
          break
        case '3':
          this.taskViewConfig.scales = ['year', 'month']
          break
        case '4':
          this.taskViewConfig.scales = ['year', 'week']
          break
        case '5':
          this.taskViewConfig.scales = ['month', 'day', 'date']
          break
      }
    }
  }
})
</script>
