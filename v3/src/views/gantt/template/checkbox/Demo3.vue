<template>
  <div>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions">
      <template #checkbox1="{ row }">
        <vxe-checkbox v-model="row.checked1"></vxe-checkbox>
      </template>

      <template #checkbox2="{ row }">
        <vxe-checkbox v-model="row.checked2"></vxe-checkbox>
        <vxe-checkbox v-model="row.checked3"></vxe-checkbox>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
  checked1: boolean
  checked2: boolean
  checked3: boolean
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      taskBarConfig: {
        showProgress: true,
        showContent: true
      },
      columns: [
        { field: 'checkbox1', width: 60, slots: { default: 'checkbox1' } },
        { field: 'checkbox2', width: 100, slots: { default: 'checkbox2' } },
        { field: 'title', title: '任务名称', minWidth: 140 },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 76, checked1: false, checked2: false, checked3: false },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 88, checked1: false, checked2: false, checked3: false },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 86, checked1: false, checked2: false, checked3: false },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 83, checked1: false, checked2: false, checked3: false },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 85, checked1: false, checked2: false, checked3: false },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 77, checked1: false, checked2: false, checked3: false },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 71, checked1: false, checked2: false, checked3: false },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 88, checked1: false, checked2: false, checked3: false },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 87, checked1: false, checked2: false, checked3: false },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 74, checked1: false, checked2: false, checked3: false }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
