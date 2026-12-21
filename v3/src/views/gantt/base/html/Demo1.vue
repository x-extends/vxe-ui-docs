<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  name: string
  describe: string
  describeHtml: string
  role: string
  start: string
  end: string
  progress: number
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
        { field: 'name', title: '姓名', sortable: true },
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
        { field: 'role', title: '<span class=green>HTML 标签与格式化</span>', type: 'html', showOverflow: true }
      ],
      data: [
        { name: 'xx1', describe: '字母 aa -1', describeHtml: '<span style="color: red">字母 <span style="color: blue">aa</span> -1</span>', role: 'oo1', start: '2024-03-01', end: '2024-03-04', progress: 10 },
        { name: 'xx2', describe: '字母 bb -2', describeHtml: '<span style="color: blue">字母 <span style="color: green">bb</span> -2</span>', role: 'oo2', start: '2024-03-03', end: '2024-03-08', progress: 17 },
        { name: 'xx3', describe: '字母 cc -3', describeHtml: '<span style="color: green">字母 <span style="color: red">cc</span> -3</span>', role: 'oo3', start: '2024-03-05', end: '2024-03-12', progress: 24 },
        { name: 'xx4', describe: '字母 dd -4', describeHtml: '<span style="color: blue">字母 <span style="color: green">dd</span> -4</span>', role: 'oo4', start: '2024-03-07', end: '2024-03-16', progress: 31 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
