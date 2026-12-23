<template>
  <div>
    name编辑：<vxe-switch v-model="nameEditRender.enabled"></vxe-switch>
    sex编辑：<vxe-switch v-model="sexEditRender.enabled"></vxe-switch>

    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeColumnPropTypes } from 'vxe-table'

import { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  name: string
  nickname: string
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
    const nameEditRender: VxeColumnPropTypes.EditRender = {
      name: 'VxeInput',
      enabled: true
    }

    const sexEditRender: VxeColumnPropTypes.EditRender = {
      name: 'VxeSelect',
      enabled: true,
      options: [
        { label: '女', value: '女' },
        { label: '男', value: '男' }
      ]
    }

    const ageEditRender: VxeColumnPropTypes.EditRender = {
      name: 'VxeNumberInput',
      props: {
        type: 'integer'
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
        { type: 'seq', width: 50 },
        { field: 'name', title: '姓名', editRender: nameEditRender },
        { field: 'sex', title: '性别', editRender: sexEditRender },
        { field: 'age', title: '年龄', editRender: ageEditRender },
        { field: 'address', title: '地址', editRender: { name: 'VxeInput' } }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, name: 'x1111', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '深圳市南山区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions,
      nameEditRender,
      sexEditRender,
      ageEditRender
    }
  }
})
</script>
