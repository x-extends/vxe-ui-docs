<template>
  <div>
    <vxe-gantt
      v-bind="ganttOptions"
      @edit-activated="editActivatedEvent"
      @edit-closed="editClosedEvent">
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeColumnPropTypes } from 'vxe-table'

import { VxeGanttProps } from 'vxe-gantt'
import { VxeSelectProps, VxeNumberInputProps } from 'vxe-pc-ui'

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
    const titleEditRender: VxeColumnPropTypes.EditRender<RowVO> = {
      name: 'input',
      events: {
        input: (cellParams) => {
          const { row, column } = cellParams
          console.log('name', row[column.field])
        }
      }
    }

    const responsibleEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeSelectProps> = {
      name: 'VxeSelect',
      options: [
        { label: '测试', value: '测试' },
        { label: '前端', value: '前端' }
      ],
      events: {
        change: (cellParams, targetParams) => {
          const { row, column } = cellParams
          console.log('sex', row[column.field])
        }
      }
    }

    const progressEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeNumberInputProps> = {
      name: 'VxeNumberInput',
      events: {
        change: (cellParams, targetParams) => {
          const { row, column } = cellParams
          console.log('age', row[column.field])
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
        mode: 'cell'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', editRender: titleEditRender }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions,
      titleEditRender,
      responsibleEditRender,
      progressEditRender
    }
  },
  methods: {
    editActivatedEvent ({ column }) {
      console.log(`激活编辑 field=${column.field}`)
    },
    editClosedEvent ({ column, row }) {
      console.log(`编辑结束 field=${column.field} 值=${row[column.field]}`)
    }
  }
})
</script>
