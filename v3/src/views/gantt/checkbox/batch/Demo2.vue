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
  type: string
  size: number
  date: string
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
        { type: 'checkbox', title: '任务名称', minWidth: 300, treeNode: true },
        { field: 'size', title: '工作量' },
        { field: 'type', title: '任务类型' },
        { field: 'date', title: '日期' }
      ],
      data: [
        { id: 10000, parentId: null, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '设计', size: 1024, date: '2020-08-01' },
        { id: 10050, parentId: null, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '评审', size: 0, date: '2021-04-01' },
        { id: 24300, parentId: 10050, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '部署', size: 1024, date: '2020-03-01' },
        { id: 20045, parentId: 24300, title: '方案设计', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '开发', size: 600, date: '2021-04-01' },
        { id: 10053, parentId: 24300, title: '界面设计', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '部署', size: 0, date: '2021-04-01' },
        { id: 24330, parentId: 10053, title: '前端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '文档', size: 25, date: '2021-10-01' },
        { id: 21011, parentId: 10053, title: '后端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '审查', size: 512, date: '2020-01-01' },
        { id: 22200, parentId: 10053, title: '接口联调', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 1024, date: '2021-06-01' },
        { id: 23666, parentId: null, title: '测试用例编制', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '测试', size: 2048, date: '2020-11-01' },
        { id: 23677, parentId: 23666, title: '功能测试', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 1024, date: '2021-06-01' },
        { id: 23671, parentId: 23677, title: '性能优化', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 1024, date: '2021-06-01' },
        { id: 23672, parentId: 23677, title: '功能验收', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 1024, date: '2021-06-01' },
        { id: 23688, parentId: 23666, title: '上线部署', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 1024, date: '2021-06-01' },
        { id: 23681, parentId: 23688, title: '文档整理', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 1024, date: '2021-06-01' },
        { id: 23682, parentId: 23688, title: '环境搭建', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 1024, date: '2021-06-01' },
        { id: 24555, parentId: null, title: '数据迁移', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '部署', size: 224, date: '2020-10-01' },
        { id: 24566, parentId: 24555, title: '代码审查', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 1024, date: '2021-06-01' },
        { id: 24577, parentId: 24555, title: '原型设计', start: '2024-03-01', end: '2024-03-05', progress: 50, type: '联调', size: 1024, date: '2021-06-01' }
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
