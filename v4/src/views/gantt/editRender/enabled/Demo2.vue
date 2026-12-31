<template>
  <div>
    全表编辑：<vxe-switch v-model="editConfig.enabled"></vxe-switch>

    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { VxeTablePropTypes, VxeColumnPropTypes } from 'vxe-table'

import { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

const editConfig = reactive<VxeTablePropTypes.EditConfig<RowVO>>({
  trigger: 'click',
  mode: 'cell',
  enabled: true
})

const titleEditRender = reactive<VxeColumnPropTypes.EditRender>({
  name: 'VxeInput'
})

const responsibleEditRender = reactive<VxeColumnPropTypes.EditRender>({
  name: 'VxeSelect',
  options: [
    { label: '测试', value: '测试' },
    { label: '前端', value: '前端' }
  ]
})

const progressEditRender = reactive<VxeColumnPropTypes.EditRender>({
  name: 'VxeNumberInput',
  props: {
    type: 'integer'
  }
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
  rowConfig: {
    keyField: 'id'
  },
  editConfig,
  columns: [
    { type: 'seq', width: 50 },
    { field: 'title', title: '任务名称', editRender: titleEditRender },
    { field: 'responsibleBy', title: '负责人', width: 160, editRender: responsibleEditRender },
    { field: 'progress', title: '进度', width: 160, editRender: progressEditRender },
    { field: 'responsibleBy', title: '负责人', width: 160, editRender: responsibleEditRender },
    { field: 'progress', title: '进度', width: 160, editRender: progressEditRender }
  ],
  data: [
    { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
    { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
    { id: 10003, title: 'x1111', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 },
    { id: 10004, title: '方案评审', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
    { id: 10005, title: '方案设计', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 }
  ]
})
</script>
