<template>
  <div>
    <vxe-button @click="selectRowEvent(ganttOptions.data[1], true)">选中第二行</vxe-button>
    <vxe-button @click="selectRowEvent(ganttOptions.data[1], false)">取消选中第二行</vxe-button>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions">
      <template #checkbox_header="{ checked, indeterminate }">
        <span class="custom-checkbox" @click.stop="toggleAllCheckboxEvent">
          <i v-if="indeterminate" class="vxe-icon-square-minus-fill"></i>
          <i v-else-if="checked" class="vxe-icon-square-checked-fill"></i>
          <i v-else class="vxe-icon-checkbox-unchecked"></i>
        </span>
      </template>

      <template #checkbox_cell="{ row, checked, indeterminate }">
        <span class="custom-checkbox" @click.stop="toggleCheckboxEvent(row)">
          <i v-if="indeterminate" class="vxe-icon-square-minus-fill"></i>
          <i v-else-if="checked" class="vxe-icon-square-checked-fill"></i>
          <i v-else class="vxe-icon-checkbox-unchecked"></i>
        </span>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttInstance, VxeGanttProps, VxeWithRequired } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeWithRequired<VxeGanttProps<RowVO>, 'data'> = {
      border: true,
      taskBarConfig: {
        showProgress: true,
        showContent: true
      },
      columns: [
        { type: 'checkbox', width: 60, slots: { header: 'checkbox_header', checkbox: 'checkbox_cell' } },
        { field: 'title', title: '任务名称', minWidth: 140 },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 71 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 99 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 76 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 91 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 95 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 91 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 81 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 98 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 95 },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 81 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    toggleAllCheckboxEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.toggleAllCheckboxRow()
      }
    },
    toggleCheckboxEvent (row) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.toggleCheckboxRow(row)
      }
    },
    selectRowEvent (row: RowVO, checked: boolean) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.setCheckboxRow(row, checked)
      }
    }
  }
})
</script>
