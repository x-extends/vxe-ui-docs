<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  describe: string
  describeHtml: string
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      rowConfig: {
        useKey: true
      },
      columnConfig: {
        useKey: true
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', sortable: true },
        {
          field: 'describeHtml',
          title: '<span class=red>HTML 标签与筛选</span>',
          type: 'html',
          sortBy: 'describe',
          filters: [
            { label: '包含 aa', value: 'aa' },
            { label: '包含 bb', value: 'bb' }
          ],
          filterMethod  ({ value, row }) {
            return row.describeHtml.indexOf(value) > -1
          }
        },
        { field: 'responsibleBy', title: '<span class=green>HTML 标签与格式化</span>', type: 'html' }
      ],
      data: [
        { title: 'xx1', describe: '字母 aa -1', describeHtml: '<span style="color: red">字母 <span style="color: blue">aa</span> -1</span>', responsibleBy: 'oo1', start: '2024-03-01', end: '2024-03-04', progress: 10 },
        { title: 'xx2', describe: '字母 bb -2', describeHtml: '<span style="color: blue">字母 <span style="color: green">bb</span> -2</span>', responsibleBy: 'oo2', start: '2024-03-03', end: '2024-03-08', progress: 17 },
        { title: 'xx3', describe: '字母 cc -3', describeHtml: '<span style="color: green">字母 <span style="color: red">cc</span> -3</span>', responsibleBy: 'oo3', start: '2024-03-05', end: '2024-03-12', progress: 24 },
        { title: 'xx4', describe: '字母 dd -4', describeHtml: '<span style="color: blue">字母 <span style="color: green">dd</span> -4</span>', responsibleBy: 'oo4', start: '2024-03-07', end: '2024-03-16', progress: 31 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
