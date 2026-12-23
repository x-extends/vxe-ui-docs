<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="tsx">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  name: string
  remark: string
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
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        {
          field: 'remark',
          title: '备注',
          width: 300,
          slots: {
            default: ({ row }) => {
              return <vxe-textarea v-model={row.remark} style="height: 80px;"></vxe-textarea>
            }
          }
        }
      ],
      data: [
        { id: 10001, name: '张三1', start: '2024-03-01', end: '2024-03-05', progress: 50, remark: '备注11 备注 备注 备注 注' },
        { id: 10002, name: '李四2', start: '2024-03-01', end: '2024-03-05', progress: 50, remark: '备注22 备注 备注 备注备注备注 注' },
        { id: 10003, name: '王五3', start: '2024-03-01', end: '2024-03-05', progress: 50, remark: '备注 备注333 备注 备注备注333备注备注备注 备注备注333备注备注备注 备注备注333备注备注备注' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
