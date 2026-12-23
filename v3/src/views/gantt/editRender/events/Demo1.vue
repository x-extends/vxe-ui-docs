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
  name: string
  role: string
  sex: string
  age: number
  address: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const nameEditRender: VxeColumnPropTypes.EditRender<RowVO> = {
      name: 'input',
      events: {
        input: (cellParams) => {
          const { row, column } = cellParams
          console.log('name', row[column.field])
        }
      }
    }

    const sexEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeSelectProps> = {
      name: 'VxeSelect',
      options: [
        { label: '女', value: '女' },
        { label: '男', value: '男' }
      ],
      events: {
        change: (cellParams, targetParams) => {
          const { row, column } = cellParams
          console.log('sex', row[column.field])
        }
      }
    }

    const ageEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeNumberInputProps> = {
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
        titleField: 'name'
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
        { field: 'name', title: '姓名', editRender: nameEditRender },
        { field: 'sex', title: '性别', editRender: sexEditRender },
        { field: 'age', title: '年龄', editRender: ageEditRender }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions,
      nameEditRender,
      sexEditRender,
      ageEditRender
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
