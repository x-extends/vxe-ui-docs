<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { VxeColumnPropTypes } from 'vxe-table'

import { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  participantList: string[]
  start: string
  end: string
  progress: number
  title: string
}

const responsibleFilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'VxeSelect',
  props: {
    clearable: true
  },
  options: [
    { label: '前端', value: '前端' },
    { label: '测试', value: '测试' }
  ]
})

const participantListFilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'VxeSelect',
  props: {
    multiple: true,
    clearable: true
  },
  options: [
    { label: '前端', value: '前端' },
    { label: '测试', value: '测试' }
  ]
})

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
  border: true,
  taskConfig: {
    titleField: 'title'
  },
  taskBarConfig: {
    showProgress: true,
    showContent: true
  },
  taskViewConfig: {
    tableStyle: {
      width: 480
    }
  },
  height: 400,
  floatingFilterConfig: {
    enabled: true
  },
  columns: [
    { field: 'title', title: '任务名称' },
    { field: 'responsibleBy', title: '负责人', filterRender: responsibleFilterRender },
    { field: 'responsibleBy', title: '负责人' },
    { field: 'participantList', title: '下拉多选', width: 200, filterRender: participantListFilterRender }
  ],
  data: [
    { id: 10001, title: '项目立项', responsibleBy: '开发工程师', participantList: [], start: '2024-03-01', end: '2024-03-05', progress: 35 },
    { id: 10002, title: '需求确认', responsibleBy: '测试工程师', participantList: ['前端', '测试'], start: '2024-03-01', end: '2024-03-05', progress: 35 },
    { id: 10003, title: '方案评审', responsibleBy: '产品经理', participantList: [], start: '2024-03-01', end: '2024-03-05', progress: 70 },
    { id: 10004, title: '方案设计', responsibleBy: '开发工程师', participantList: [], start: '2024-03-01', end: '2024-03-05', progress: 90 },
    { id: 10005, title: '界面设计', responsibleBy: '测试工程师', participantList: ['前端'], start: '2024-03-01', end: '2024-03-05', progress: 35 },
    { id: 10006, title: '前端实现', responsibleBy: '开发工程师', participantList: ['前端'], start: '2024-03-01', end: '2024-03-05', progress: 50 },
    { id: 10007, title: '后端实现', responsibleBy: '产品经理', participantList: ['前端', '测试'], start: '2024-03-01', end: '2024-03-05', progress: 70 },
    { id: 10008, title: '接口联调', responsibleBy: '开发工程师', participantList: [], start: '2024-03-01', end: '2024-03-05', progress: 90 }
  ]
})
</script>
