<template>
  <div>
    <vxe-gantt class="mygantt-style1" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      headerCellClassName ({ column }) {
        if (column.field === 'name') {
          return 'col-blue'
        }
        return null
      },
      rowClassName ({ rowIndex }) {
        if ([2, 3, 5].includes(rowIndex)) {
          return 'row-green'
        }
        return null
      },
      cellClassName ({ row, column }) {
        if (column.field === 'sex') {
          if (row.responsibleBy >= '1') {
            return 'col-red'
          } else if (row.progress === 26) {
            return 'col-orange'
          }
        }
        return null
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        {
          field: 'progress',
          title: '进度',
          headerClassName () {
            return 'col-orange'
          }
        },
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
    }

    return {
      ganttOptions
    }
  }
})
</script>

<style lang="scss">
.mygantt-style1.vxe-gantt .vxe-body--row.row-green {
  background-color: #187;
  color: #fff;
}
.mygantt-style1.vxe-gantt .vxe-header--column.col-blue {
  background-color: #2db7f5;
  color: #fff;
}
.mygantt-style1.vxe-gantt .vxe-header--column.col-orange {
  background-color: orange;
  color: #fff;
}
.mygantt-style1.vxe-gantt .vxe-body--column.col-red {
  background-color: red;
  color: #fff;
}
</style>
