<template>
  <div>
    <vxe-button status="primary" @click="toggleReadonly">切换</vxe-button>

    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { VxeColumnPropTypes, VxeWithRequired } from 'vxe-table'

import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeSelectProps } from 'vxe-pc-ui'

interface RowVO {
  id: number
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

const responsibleEditRender = reactive<VxeColumnPropTypes.EditRender<RowVO, VxeSelectProps>>({
  name: 'VxeSelect',
  options: [
    { label: '测试', value: '测试' },
    { label: '前端', value: '前端' }
  ]
})

const ganttOptions = reactive<VxeWithRequired<VxeGanttProps<RowVO>, 'editConfig'>>({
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
  editConfig: {
    enabled: true,
    trigger: 'click',
    mode: 'row'
  },
  columns: [
    { type: 'seq', width: 70 },
    { field: 'title', title: '任务名称', minWidth: 200, editRender: { name: 'VxeInput' } },
    { field: 'responsibleBy', title: '负责人', width: 160, editRender: responsibleEditRender }
  ],
  data: [
    { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
    { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
    { id: 10003, title: '方案评审', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 }
  ]
})

const toggleReadonly = () => {
  ganttOptions.editConfig.enabled = !ganttOptions.editConfig.enabled
}
</script>
