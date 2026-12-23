<template>
  <div>
    <vxe-gantt
      ref="ganttRef"
      v-bind="ganttOptions"
      @checkbox-range-select="checkboxRangeSelectEvent">
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttInstance, VxeGanttProps, VxeGanttListeners } from 'vxe-gantt'

interface RowVO {
  id: number
  parentId: number | null
  name: string
  type: string
  size: number
  date: string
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
      height: 500,
      columnConfig: {
        resizable: true
      },
      rowConfig: {
        keyField: 'id',
        isHover: true
      },
      checkboxConfig: {
        labelField: 'name',
        highlight: true,
        isShiftKey: true
      },
      treeConfig: {
        transform: true,
        rowField: 'id',
        parentField: 'parentId'
      },
      columns: [
        { type: 'seq', width: 70 },
        { type: 'checkbox', title: '姓名', minWidth: 300, treeNode: true },
        { field: 'size', title: '尺寸' },
        { field: 'type', title: '类型' },
        { field: 'date', title: '日期' }
      ],
      data: [
        { id: 10000, parentId: null, name: '张三1', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'mp3', size: 1024, date: '2020-08-01' },
        { id: 10050, parentId: null, name: '李四2', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'mp4', size: 0, date: '2021-04-01' },
        { id: 24300, parentId: 10050, name: '王五3', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'avi', size: 1024, date: '2020-03-01' },
        { id: 20045, parentId: 24300, name: '赵六4', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'html', size: 600, date: '2021-04-01' },
        { id: 10053, parentId: 24300, name: '张三5', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'avi', size: 0, date: '2021-04-01' },
        { id: 24330, parentId: 10053, name: '李四6', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'txt', size: 25, date: '2021-10-01' },
        { id: 21011, parentId: 10053, name: '王五7', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'pdf', size: 512, date: '2020-01-01' },
        { id: 22200, parentId: 10053, name: '赵六8', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23666, parentId: null, name: '张三9', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'xlsx', size: 2048, date: '2020-11-01' },
        { id: 23677, parentId: 23666, name: '李四10', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23671, parentId: 23677, name: '王五11', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23672, parentId: 23677, name: '赵六12', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23688, parentId: 23666, name: '张三13', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23681, parentId: 23688, name: '李四14', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23682, parentId: 23688, name: '王五15', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'js', size: 1024, date: '2021-06-01' },
        { id: 24555, parentId: null, name: '赵六16', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'avi', size: 224, date: '2020-10-01' },
        { id: 24566, parentId: 24555, name: '张三17', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'js', size: 1024, date: '2021-06-01' },
        { id: 24577, parentId: 24555, name: '李四18', start: '2024-03-01', end: '2024-03-05', progress: 50, type: 'js', size: 1024, date: '2021-06-01' }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    checkboxRangeSelectEvent ({ rangeRecords }) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        console.log('按键批量选择', rangeRecords.length)
      }
    }
  }
})
</script>
