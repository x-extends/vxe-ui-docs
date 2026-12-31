<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #edit_name="{ row }">
        <vxe-input v-model="row.title"></vxe-input>
      </template>
      <template #default_name="{ row }">
        <span>{{ row.title }}</span>
      </template>

      <template #currUser_edit="{ row }">
        <vxe-table-select v-model="row.currUser" :options="currUserOptions" :columns="currUserColumns"></vxe-table-select>
      </template>
      <template #currUser_default="{ row }">
        <span>{{ formatCurrUserLabel(row.currUser) }}</span>
      </template>

      <template #currUserList_edit="{ row }">
        <vxe-table-select v-model="row.currUserList" :options="currUserListOptions" :columns="currUserListColumns" multiple></vxe-table-select>
      </template>
      <template #currUserList_default="{ row }">
        <span>{{ formatCurrUserListLabel(row.currUserList) }}</span>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeTableSelectPropTypes } from 'vxe-pc-ui'

interface RowVO {
  id: number
  responsibleBy: string
  currUser: number | null
  currUserList: number[]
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
        { field: 'currUser', title: '下拉树单选', width: 200, editRender: {}, slots: { edit: 'currUser_edit', default: 'currUser_default' } },
        { field: 'currUserList', title: '下拉树多选', width: 200, editRender: {}, slots: { edit: 'currUserList_edit', default: 'currUserList_default' } }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', currUser: null, currUserList: [], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', currUser: 10002, currUserList: [10001], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', currUser: null, currUserList: [10001, 10004], start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    const currUserColumns: VxeTableSelectPropTypes.Columns = [
      { field: 'label', title: '任务名称' },
      { field: 'responsibleBy', title: '负责人' }
    ]
    const currUserOptions: VxeTableSelectPropTypes.Options = [
      { value: 10001, label: '项目经理', role: '开发工程师', sex: '前端', age: 28, address: '上海市浦东新区' },
      { value: 10002, label: '前端工程师', role: '测试工程师', sex: '测试', age: 22, address: '广州市天河区' },
      { value: 10003, label: '后端工程师', role: '产品经理', sex: '前端', age: 32, address: '上海市浦东新区' },
      { value: 10004, label: '测试工程师', role: '设计师', sex: '测试', age: 24, address: '上海市浦东新区' }
    ]

    const currUserListColumns: VxeTableSelectPropTypes.Columns = [
      { field: 'label', title: '任务名称' },
      { field: 'responsibleBy', title: '负责人' }
    ]
    const currUserListOptions: VxeTableSelectPropTypes.Options = [
      { value: 10001, label: '项目经理', role: '开发工程师', sex: '前端', age: 28, address: '上海市浦东新区' },
      { value: 10002, label: '前端工程师', role: '测试工程师', sex: '测试', age: 22, address: '广州市天河区' },
      { value: 10003, label: '后端工程师', role: '产品经理', sex: '前端', age: 32, address: '上海市浦东新区' },
      { value: 10004, label: '测试工程师', role: '设计师', sex: '测试', age: 24, address: '上海市浦东新区' }
    ]

    return {
      ganttOptions,
      currUserColumns,
      currUserOptions,
      currUserListColumns,
      currUserListOptions
    }
  },
  methods: {
    formatCurrUserLabel (val: string) {
      const item = this.currUserOptions.find(item => item.value === val)
      return item ? item.label : val
    },
    formatCurrUserListLabel (vals: string[]) {
      if (vals) {
        return vals.map(val => {
          const item = this.currUserListOptions.find(item => item.value === val)
          return item ? item.label : val
        }).join(',')
      }
      return ''
    }
  }
})
</script>
