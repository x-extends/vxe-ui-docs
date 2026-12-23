<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #edit_name="{ row }">
        <vxe-input v-model="row.name"></vxe-input>
      </template>
      <template #default_name="{ row }">
        <span>{{ row.name }}</span>
      </template>

      <template #userNameEdit="{ row }">
        <DemoUserSelectPulldown v-model="row.userName" />
      </template>
      <template #userNameDefault="{ row }">
        <vxe-icon name="user"></vxe-icon>
        <span>{{ row.userName }}</span>
      </template>

      <template #roleEdit="{ row }">
        <DemoRoleSelectPulldown v-model="row.role" />
      </template>
      <template #roleDefault="{ row }">
        <vxe-icon name="company"></vxe-icon>
        <span>{{ row.role }}</span>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttProps } from 'vxe-gantt'
// import DemoUserSelectPulldown from './DemoUserSelectPulldown.vue'
// import DemoRoleSelectPulldown from './DemoRoleSelectPulldown.vue'

interface RowVO {
  id: number
  name: string
  role: string
  userName: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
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
        { field: 'name', title: '姓名', minWidth: 200, editRender: { autoFocus: 'input' }, slots: { edit: 'edit_name', default: 'default_name' } },
        { field: 'userName', title: '下拉列表', width: 200, editRender: { autoFocus: 'input' }, slots: { edit: 'userNameEdit', default: 'userNameDefault' } },
        { field: 'role', title: '下拉表格', width: 200, editRender: { autoFocus: 'input' }, slots: { edit: 'roleEdit', default: 'roleDefault' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', userName: 'test6', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, name: '李四2', role: '测试工程师', userName: 'test1', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, name: '王五3', role: '产品经理', userName: 'test5', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10004, name: '赵六4', role: '测试工程师', userName: 'test5', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10005, name: '张三5', role: '开发工程师', userName: 'test2', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10006, name: '李四6', role: '开发工程师', userName: 'test1', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10007, name: '王五7', role: '产品经理', userName: 'test7', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10008, name: '赵六8', role: '开发工程师', userName: 'test5', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
