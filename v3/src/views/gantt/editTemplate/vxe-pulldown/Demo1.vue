<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #edit_name="{ row }">
        <vxe-input v-model="row.title"></vxe-input>
      </template>
      <template #default_name="{ row }">
        <span>{{ row.title }}</span>
      </template>

      <template #userNameEdit="{ row }">
        <DemoUserSelectPulldown v-model="row.userName" />
      </template>
      <template #userNameDefault="{ row }">
        <vxe-icon name="user"></vxe-icon>
        <span>{{ row.userName }}</span>
      </template>

      <template #roleEdit="{ row }">
        <DemoRoleSelectPulldown v-model="row.responsibleBy" />
      </template>
      <template #roleDefault="{ row }">
        <vxe-icon name="company"></vxe-icon>
        <span>{{ row.responsibleBy }}</span>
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
  responsibleBy: string
  userName: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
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
        { field: 'title', title: '任务名称', minWidth: 200, editRender: { autoFocus: 'input' }, slots: { edit: 'edit_name', default: 'default_name' } },
        { field: 'userName', title: '下拉列表', width: 200, editRender: { autoFocus: 'input' }, slots: { edit: 'userNameEdit', default: 'userNameDefault' } },
        { field: 'responsibleBy', title: '下拉表格', width: 200, editRender: { autoFocus: 'input' }, slots: { edit: 'roleEdit', default: 'roleDefault' } }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', userName: 'test6', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', userName: 'test1', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', userName: 'test5', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10004, title: '方案设计', responsibleBy: '测试工程师', userName: 'test5', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10005, title: '界面设计', responsibleBy: '开发工程师', userName: 'test2', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10006, title: '前端实现', responsibleBy: '开发工程师', userName: 'test1', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10007, title: '后端实现', responsibleBy: '产品经理', userName: 'test7', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10008, title: '接口联调', responsibleBy: '开发工程师', userName: 'test5', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
