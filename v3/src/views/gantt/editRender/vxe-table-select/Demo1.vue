<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeTableSelectProps } from 'vxe-pc-ui'

interface RowVO {
  id: number
  name: string
  role: string
  currUser: number | null
  currUserList: number[]
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const currUserEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeTableSelectProps> = {
      name: 'VxeTableSelect',
      props: {
        columns: [
          { field: 'label', title: '姓名' },
          { field: 'role', title: '岗位' },
          { field: 'sex', title: '性别' },
          { field: 'address', title: '地址' }
        ]
      },
      options: [
        { value: 10001, label: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { value: 10002, label: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { value: 10003, label: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { value: 10004, label: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    const currUserListEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeTableSelectProps> = {
      name: 'VxeTableSelect',
      props: {
        multiple: true,
        columns: [
          { field: 'label', title: '姓名' },
          { field: 'role', title: '岗位' },
          { field: 'sex', title: '性别' },
          { field: 'address', title: '地址' }
        ]
      },
      options: [
        { value: 10001, label: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { value: 10002, label: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { value: 10003, label: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { value: 10004, label: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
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
        mode: 'row'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200, editRender: { name: 'VxeInput' } },
        { field: 'currUser', title: '下拉表格单选', width: 200, editRender: currUserEditRender },
        { field: 'currUserList', title: '下拉表格多选', width: 200, editRender: currUserListEditRender }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', currUser: null, currUserList: [], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, name: '李四2', role: '测试工程师', currUser: 10002, currUserList: [10001], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, name: '王五3', role: '产品经理', currUser: null, currUserList: [10001, 10004], start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions,
      currUserEditRender,
      currUserListEditRender
    }
  }
})
</script>
