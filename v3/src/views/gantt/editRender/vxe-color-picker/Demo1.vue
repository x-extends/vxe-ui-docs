<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  color1: string
  color2: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const color2EditRender: VxeColumnPropTypes.EditRender<RowVO> = {
      name: 'VxeColorPicker',
      options: [
        '#DC143C', '#FF1493', '#FF00FF', '#9932CC', '#6A5ACD', '#0000FF', '#00008B', '#778899', '#1E90FF', '#00BFFF', '#5F9EA0', '#00FFFF', '#008080', '#7FFFAA', '#3CB371', '#FFFF00', '#808000', '#EEE8AA', '#FFD700', '#FFA500'
      ]
    }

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
      editConfig: {
        trigger: 'click',
        mode: 'row'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 180, editRender: { name: 'VxeInput', props: { clearable: true } } },
        { field: 'color1', title: '颜色1', width: 100, editRender: { name: 'VxeColorPicker' } },
        { field: 'color2', title: '颜色2', width: 100, editRender: color2EditRender }
      ],
      data: [
        { id: 10001, title: '项目立项', color1: '', color2: '#FF00FF', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', color1: '#409eff', color2: '', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions,
      color2EditRender
    }
  }
})
</script>
