<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeColumnPropTypes } from 'vxe-table'

import { VxeGanttProps } from 'vxe-gantt'
import { VxeInputProps } from 'vxe-pc-ui'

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
    const titleEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeInputProps> = {
      name: 'VxeInput'
    }

    const roleEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeInputProps> = {
      name: 'VxeInput',
      props: {
        clearable: true,
        showWordCount: true
      },
      events: {
        input (cellParams, eventParams) {
          const { row, column } = cellParams
          console.log('input', row, column.field, eventParams.value)
        }
      }
    }

    const ganttOptions: VxeGanttProps<RowVO> = {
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
        trigger: 'click',
        mode: 'row'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', editRender: titleEditRender },
        { field: 'responsibleBy', title: '负责人', editRender: roleEditRender }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions,
      titleEditRender,
      roleEditRender
    }
  }
})
</script>
