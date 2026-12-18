<template>
  <div>
    <vxe-gantt
      ref="ganttRef"
      v-bind="ganttOptions"
      @checkbox-range="checkboxRangeSelectEvent">
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'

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
      height: 500,
      columnConfig: {
        resizable: true
      },
      rowConfig: {
        isHover: true
      },
      checkboxConfig: {
        labelField: 'title',
        highlight: true,
        isShiftKey: true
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
      columns: [
        { type: 'checkbox', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-04', progress: 85 },
        { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 99 },
        { id: 10003, title: '方案设计', start: '2024-03-03', end: '2024-03-11', progress: 78 },
        { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 83 },
        { id: 10005, title: '界面设计', start: '2024-03-08', end: '2024-03-15', progress: 90 },
        { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 98 },
        { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 84 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 100 },
        { id: 10009, title: '测试用例编制', start: '2024-03-19', end: '2024-03-20', progress: 71 },
        { id: 10010, title: '功能验收', start: '2024-03-12', end: '2024-03-20', progress: 100 }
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
