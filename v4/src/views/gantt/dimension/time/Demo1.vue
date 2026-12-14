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

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeGanttProps, VxeGanttPropTypes } from 'vxe-gantt'

interface RowVO {
  id: number
  name: string
  start: string
  end: string
  progress: number
}

const viewMode = ref('1')

const taskViewConfig = reactive<VxeGanttPropTypes.TaskViewConfig>({
  scales: ['date']
})

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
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
    { field: 'name', title: '任务名称' },
    { field: 'start', title: '开始时间', width: 160 },
    { field: 'end', title: '结束时间', width: 160 }
  ],
  data: [
    { id: 10001, name: '项目启动', start: '2024-03-02 08:30:00', end: '2024-03-03 09:45:30', progress: 73 },
    { id: 10002, name: '需求调研', start: '2024-03-02 12:30:10', end: '2024-03-03 08:20:30', progress: 84 },
    { id: 10003, name: '产品设计', start: '2024-03-02 08:30:00', end: '2024-03-02 09:20:40', progress: 84 },
    { id: 10004, name: '原型评审', start: '2024-03-02 10:20:45', end: '2024-03-02 10:50:45', progress: 73 },
    { id: 10005, name: 'UI 设计', start: '2024-03-02 10:00:20', end: '2024-03-02 11:02:30', progress: 92 },
    { id: 10006, name: '前端开发', start: '2024-03-02 11:10:20', end: '2024-03-02 12:20:50', progress: 78 },
    { id: 10007, name: '后端开发', start: '2024-03-02 12:30:10', end: '2024-03-02 12:20:50', progress: 97 },
    { id: 10008, name: '接口联调', start: '2024-03-02 14:20:10', end: '2024-03-02 14:20:50', progress: 73 },
    { id: 10009, name: '测试用例编写', start: '2024-03-04 16:30:20', end: '2024-03-05 16:50:30', progress: 88 },
    { id: 10010, name: '功能测试', start: '2024-03-03 15:20:20', end: '2024-03-04 10:15:30', progress: 87 }
  ]
})
const changeViewEvent = () => {
  switch (viewMode.value) {
    case '1':
      taskViewConfig.scales = ['date']
      break
    case '2':
      taskViewConfig.scales = ['date', 'hour']
      break
    case '3':
      taskViewConfig.scales = ['hour', 'minute']
      break
  }
}
</script>
