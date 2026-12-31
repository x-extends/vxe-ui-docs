<template>
  <div>
    <div>已选：{{ selectSize }} 行</div>
    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps, VxeGanttInstance } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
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
      height: 500,
      rowConfig: {
        keyField: 'id',
        isHover: true
      },
      checkboxConfig: {
        labelField: 'name',
        highlight: true
      },
      columns: [
        { type: 'checkbox', title: '任务名称', width: 300 },
        { field: 'id', title: 'ID' }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师' },
        { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师' },
        { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理' },
        { id: 10004, title: '方案设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '设计师' },
        { id: 10005, title: '界面设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师' }
      ]
    }

    const updateComp = 0

    return {
      updateComp,
      ganttOptions
    }
  },
  computed: {
    selectSize () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if (this.updateComp && $gantt) {
        const selectRecords = $gantt.getCheckboxRecords()
        return selectRecords.length
      }
      return 0
    }
  },
  mounted () {
    // 确保组件已被加载后才能调用 selectSize getCheckboxRecords 方法
    this.updateComp++
  }
})
</script>
