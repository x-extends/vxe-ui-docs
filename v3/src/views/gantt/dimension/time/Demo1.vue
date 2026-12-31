<template>
  <div>
    <vxe-radio-group v-model="viewMode" @change="changeViewEvent">
      <vxe-radio-button checked-value="1" content="天视图"></vxe-radio-button>
      <vxe-radio-button checked-value="2" content="小时视图"></vxe-radio-button>
      <vxe-radio-button checked-value="3" content="分钟视图"></vxe-radio-button>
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
      scales: ['date']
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
      taskViewConfig,
      columns: [
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 160 },
        { field: 'end', title: '结束时间', width: 160 }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-02 08:30:00', end: '2024-03-03 09:45:30', progress: 71 },
        { id: 10002, title: '需求确认', start: '2024-03-02 12:30:10', end: '2024-03-03 08:20:30', progress: 72 },
        { id: 10003, title: '方案设计', start: '2024-03-02 08:30:00', end: '2024-03-02 09:20:40', progress: 79 },
        { id: 10004, title: '方案评审', start: '2024-03-02 10:20:45', end: '2024-03-02 10:50:45', progress: 72 },
        { id: 10005, title: '界面设计', start: '2024-03-02 10:00:20', end: '2024-03-02 11:02:30', progress: 98 },
        { id: 10006, title: '前端实现', start: '2024-03-02 11:10:20', end: '2024-03-02 12:20:50', progress: 75 },
        { id: 10007, title: '后端实现', start: '2024-03-02 12:30:10', end: '2024-03-02 12:20:50', progress: 92 },
        { id: 10008, title: '接口联调', start: '2024-03-02 14:20:10', end: '2024-03-02 14:20:50', progress: 94 },
        { id: 10009, title: '测试用例编制', start: '2024-03-04 16:30:20', end: '2024-03-05 16:50:30', progress: 90 },
        { id: 10010, title: '功能验收', start: '2024-03-03 15:20:20', end: '2024-03-04 10:15:30', progress: 89 }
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
          this.taskViewConfig.scales = ['date']
          break
        case '2':
          this.taskViewConfig.scales = ['date', 'hour']
          break
        case '3':
          this.taskViewConfig.scales = ['hour', 'minute']
          break
      }
    }
  }
})
</script>
