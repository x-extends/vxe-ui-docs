<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      emptyText: '没有更多数据了！',
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' }
      ],
      data: []
    }

    return {
      ganttOptions
    }
  }
})
</script>
