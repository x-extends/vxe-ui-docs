<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #hobbyList1Default="{ row  }">
        <vxe-checkbox-group v-model="row.checked1" :options="hobbyOptions"></vxe-checkbox-group>
      </template>

      <template #hobbyList2Default="{ row  }">
        <vxe-checkbox-group v-model="row.checked2" :options="hobbyOptions"></vxe-checkbox-group>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="tsx">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  hobbyList1: string[]
  hobbyList2: string[]
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const hobbyOptions = [
      { label: '爬山', value: '1' },
      { label: '游泳', value: '2' },
      { label: '干饭', value: '3' }
    ]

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
      columns: [],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', hobbyList1: [], hobbyList2: ['1', '2'] },
        { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', hobbyList1: ['2'], hobbyList2: [] },
        { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', hobbyList1: ['1', '3'], hobbyList2: ['2'] }
      ]
    }

    return {
      ganttOptions,
      hobbyOptions
    }
  },
  created () {
    this.ganttOptions.columns = [
      { type: 'seq', width: 70 },
      { field: 'title', title: '任务名称', minWidth: 200 },
      {
        field: 'hobbyList1',
        title: '只读',
        width: 300,
        slots: {
          default: ({ row }) => {
            return <vxe-checkbox-group v-model={row.hobbyList1} options={this.hobbyOptions}></vxe-checkbox-group>
          }
        }
      },
      {
        field: 'hobbyList2',
        title: '编辑',
        width: 300,
        slots: {
          default: ({ row }) => {
            return <vxe-checkbox-group v-model={row.hobbyList2} options={this.hobbyOptions}></vxe-checkbox-group>
          }
        }
      }
    ]
  }
})
</script>
