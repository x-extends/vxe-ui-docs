<template>
  <div>
    <vxe-gantt
      class="mygantt-style2"
      v-bind="ganttOptions"
      @cell-click="cellClickEvent"
    >
    </vxe-gantt>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeGanttProps } from 'vxe-gantt'
import { VxeTableEvents, VxeTableDefines } from 'vxe-table'

interface RowVO {
  id: number
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

const selectRow = ref<RowVO>()
const selectColumn = ref<VxeTableDefines.ColumnInfo<RowVO>>()

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
  border: true,
  cellClassName ({ row, column }) {
    if (row === selectRow.value && column === selectColumn.value) {
      return 'col-orange'
    }
    return null
  },
  columns: [
    { type: 'seq', width: 70 },
    { field: 'title', title: '任务名称' },
    { field: 'attr1', title: 'Attr1' }
  ],
  data: [
    { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-04', progress: 10 },
    { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-03', end: '2024-03-08', progress: 17 },
    { id: 10003, title: '方案评审', responsibleBy: '产品经理', start: '2024-03-05', end: '2024-03-12', progress: 24 },
    { id: 10004, title: '方案设计', responsibleBy: '设计师', start: '2024-03-07', end: '2024-03-16', progress: 31 },
    { id: 10005, title: '界面设计', responsibleBy: '开发工程师', start: '2024-03-09', end: '2024-03-20', progress: 38 },
    { id: 10006, title: '前端实现', responsibleBy: '设计师', start: '2024-03-11', end: '2024-03-24', progress: 45 },
    { id: 10007, title: '后端实现', responsibleBy: '测试工程师', start: '2024-03-13', end: '2024-03-28', progress: 52 },
    { id: 10008, title: '接口联调', responsibleBy: '开发工程师', start: '2024-03-15', end: '2024-04-01', progress: 59 }
  ]
})

const cellClickEvent: VxeTableEvents.CellClick<RowVO> = ({ row, column }) => {
  selectRow.value = row
  selectColumn.value = column
}
</script>

<style lang="scss">
.mygantt-style2.vxe-gantt .vxe-body--column.col-orange {
  background-color: #eecbb4;
  color: #fff;
}
</style>
