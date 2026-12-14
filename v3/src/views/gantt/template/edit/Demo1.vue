<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #title_edit="{ row }">
        <vxe-input v-model="row.num"></vxe-input>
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
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      showOverflow: true,
      editConfig: {
        mode: 'cell',
        trigger: 'click'
      },
      taskBarConfig: {
        showProgress: true,
        showContent: true
      },
      columns: [
        { type: 'seq', width: 60 },
        { field: 'title', title: '任务名称', minWidth: 160, editRender: {}, slots: { edit: 'title_edit' } },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 85 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 86 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 71 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 73 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 87 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
