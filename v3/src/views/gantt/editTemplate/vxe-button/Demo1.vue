<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #edit_name="{ row }">
        <vxe-input v-model="row.name" clearable></vxe-input>
      </template>

      <template #action="{ row }">
        <vxe-button mode="text" status="primary" @click="approveRow(row)">通过</vxe-button>
        <vxe-button mode="text" status="error" @click="rejectionRow(row)">驳回</vxe-button>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  address: string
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
        { field: 'name', title: '姓名', minWidth: 180, editRender: {}, slots: { edit: 'edit_name' } },
        { field: 'action', title: '操作', width: 180, slots: { default: 'action' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', address: '广州市天河区', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', address: '上海市浦东新区', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    approveRow (row: RowVO) {
      VxeUI.modal.message({
        content: `通过审批：${row.name}`,
        status: 'success'
      })
    },
    rejectionRow (row: RowVO) {
      VxeUI.modal.message({
        content: `驳回审批：${row.name}`,
        status: 'error'
      })
    }
  }
})
</script>
