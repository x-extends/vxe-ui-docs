<template>
  <div>
    <vxe-button status="primary" @click="toggleReadonly">切换</vxe-button>

    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes, VxeWithRequired } from 'vxe-table'

import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeSelectProps } from 'vxe-pc-ui'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const sexEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeSelectProps> = {
      name: 'VxeSelect',
      options: [
        { label: '女', value: '女' },
        { label: '男', value: '男' }
      ]
    }

    const ganttOptions: VxeWithRequired<VxeGanttProps<RowVO>, 'editConfig'> = {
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
        enabled: true,
        trigger: 'click',
        mode: 'row'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200, editRender: { name: 'VxeInput' } },
        { field: 'sex', title: '性别', width: 200, editRender: sexEditRender },
        { field: 'age', title: '年龄', minWidth: 200, editRender: { name: 'VxeNumberInput' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: 'role2', sex: '', age: 24, start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, name: '李四2', role: 'role10', sex: '女', age: 24, start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, name: '王五3', role: 'role200', sex: '男', age: 24, start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions,
      sexEditRender
    }
  },
  methods: {
    toggleReadonly () {
      this.ganttOptions.editConfig.enabled = !this.ganttOptions.editConfig.enabled
    }
  }
})
</script>
