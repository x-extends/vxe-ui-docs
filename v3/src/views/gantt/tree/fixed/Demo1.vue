<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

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
      treeConfig: {
        transform: true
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
        { type: 'seq', width: 70, fixed: 'left' },
        { field: 'title', title: '任务名称', minWidth: 300, treeNode: true, fixed: 'left' },
        { field: 'size', title: '工作量', width: 300 },
        { field: 'type', title: '任务类型', width: 200 },
        { field: 'attr1', title: 'Attr1', width: 400 },
        { field: 'attr2', title: 'Attr2', width: 500 },
        { field: 'attr3', title: 'Attr3', width: 400 },
        { field: 'date', title: '日期', width: 200, fixed: 'right' }
      ],
      data: [
        { id: 10000, parentId: null, title: '项目立项', type: '设计', size: 1024, date: '2020-08-22', start: '2020-08-22', end: '2020-08-29', progress: 92 },
        { id: 10050, parentId: null, title: '需求确认', type: '评审', size: 0, date: '2021-04-01', start: '2021-04-01', end: '2021-04-08', progress: 71 },
        { id: 24300, parentId: 10050, title: '需求确认', type: '部署', size: 256, date: '2020-03-01', start: '2020-03-01', end: '2020-03-08', progress: 71 },
        { id: 20045, parentId: 24300, title: '需求确认', type: '开发', size: 600, date: '2021-04-17', start: '2021-04-17', end: '2021-04-24', progress: 87 },
        { id: 10053, parentId: 24300, title: '方案评审', type: '部署', size: 0, date: '2021-04-25', start: '2021-04-25', end: '2021-05-02', progress: 70 },
        { id: 24330, parentId: 10053, title: '需求确认', type: '部署', size: 25, date: '2021-10-23', start: '2021-10-23', end: '2021-10-30', progress: 93 },
        { id: 21011, parentId: 10053, title: '方案设计', type: '部署', size: 512, date: '2020-01-15', start: '2020-01-15', end: '2020-01-22', progress: 85 },
        { id: 22200, parentId: 10053, title: '需求确认', type: '评审', size: 1024, date: '2021-06-19', start: '2021-06-19', end: '2021-06-26', progress: 89 },
        { id: 23666, parentId: null, title: '界面设计', type: '评审', size: 4086, date: '2020-11-21', start: '2020-11-21', end: '2020-11-28', progress: 91 },
        { id: 23677, parentId: 23666, title: '需求确认', type: '联调', size: 7226, date: '2021-06-06', start: '2021-06-06', end: '2021-06-13', progress: 76 },
        { id: 23671, parentId: 23677, title: '前端实现', type: '开发', size: 8340, date: '2021-06-05', start: '2021-06-05', end: '2021-06-12', progress: 75 },
        { id: 23672, parentId: 23677, title: '需求确认', type: '优化', size: 512, date: '2021-06-03', start: '2021-06-03', end: '2021-06-10', progress: 73 },
        { id: 23688, parentId: 23666, title: '后端实现', type: '评审', size: 256, date: '2021-06-12', start: '2021-06-12', end: '2021-06-19', progress: 82 },
        { id: 23681, parentId: 23688, title: '接口联调', type: '设计', size: 10240, date: '2021-06-11', start: '2021-06-11', end: '2021-06-18', progress: 81 },
        { id: 23682, parentId: 23688, title: '需求确认', type: '联调', size: 4086, date: '2021-06-08', start: '2021-06-08', end: '2021-06-15', progress: 78 },
        { id: 24555, parentId: null, title: '需求确认', type: '部署', size: 224, date: '2020-10-01', start: '2020-10-01', end: '2020-10-08', progress: 71 },
        { id: 24566, parentId: 24555, title: '需求确认', type: '开发', size: 1024, date: '2021-06-16', start: '2021-06-16', end: '2021-06-23', progress: 86 },
        { id: 24577, parentId: 24555, title: '测试用例编制', type: '联调', size: 9600, date: '2021-06-14', start: '2021-06-14', end: '2021-06-21', progress: 84 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
