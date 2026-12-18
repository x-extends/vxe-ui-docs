<template>
  <div>
    <vxe-gantt ref="ganttRef" v-bind="ganttOptions">
      <template #sex_filter="{ column }">
        <vxe-input v-model="option.data" v-for="(option, index) in column.filters" :key="index" @change="changeFilterEvent(option)"></vxe-input>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps, VxeGanttInstance } from 'vxe-gantt'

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
      taskBarConfig: {
        showProgress: true,
        showContent: true
      },
      columns: [
        { type: 'checkbox', width: 60 },
        {
          field: 'title',
          title: '任务名称',
          minWidth: 140,
          filters: [
            { data: '' }
          ],
          filterMethod ({ option, cellValue }) {
            return `${cellValue}`.indexOf(option.data) > -1
          },
          slots: {
            filter: 'sex_filter'
          }
        },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 79 },
        { id: 10004, title: '', start: '2024-03-05', end: '2024-03-11', progress: 73 },
        { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 93 },
        { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 78 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 85 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    changeFilterEvent (option: any) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance
      if ($gantt) {
        $gantt.updateFilterOptionStatus(option, !!option.data)
      }
    }
  }
})
</script>
