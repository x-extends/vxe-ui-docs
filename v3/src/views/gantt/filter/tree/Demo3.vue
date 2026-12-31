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
      filterConfig: {
        // 是否允许同时筛选子孙节点
        isDeep: true,
        // 是否精确筛选到每一行，默认情况下是父级被匹配到则所有子级也被匹配；如果传 true 则会对每一行进行筛选
        isEvery: true
      },
      treeConfig: {
        transform: true,
        rowField: 'id',
        parentField: 'parentId'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 300, treeNode: true },
        { field: 'size', title: '工作量' },
        {
          field: 'type',
          title: '类型',
          filters: [
            { label: '设计', value: '设计' },
            { label: '评审', value: '评审' },
            { label: '开发', value: '开发' },
            { label: '联调', value: '联调' },
            { label: '优化', value: '优化' }
          ]
        },
        {
          field: 'date',
          title: '日期',
          filters: [
            { label: '2020-08-22', value: '2020-08-22' },
            { label: '2021-06-11', value: '2021-06-11' }
          ]
        }
      ],
      data: [
        { id: 10000, parentId: null, title: '项目立项', type: '联调', size: 1024, date: '2020-08-22', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10050, parentId: null, title: '需求确认', type: '优化', size: 0, date: '2021-06-11', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 24300, parentId: 10050, title: '需求确认', type: '联调', size: 256, date: '2020-08-22', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 20045, parentId: 24300, title: '需求确认', type: '开发', size: 600, date: '2021-06-11', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10053, parentId: 24300, title: '方案评审', type: '联调', size: 0, date: '2021-06-11', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 24330, parentId: 10053, title: '需求确认', type: '联调', size: 25, date: '2020-08-22', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 21011, parentId: 10053, title: '方案设计', type: '优化', size: 512, date: '2021-06-11', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 22200, parentId: 10053, title: '需求确认', type: '联调', size: 1024, date: '2020-08-22', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 23666, parentId: null, title: '界面设计', type: '优化', size: 4086, date: '2020-08-22', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 23677, parentId: 23666, title: '需求确认', type: '联调', size: 7226, date: '2021-06-11', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 23671, parentId: 23677, title: '前端实现', type: '开发', size: 8340, date: '2020-08-22', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 23672, parentId: 23677, title: '需求确认', type: '优化', size: 512, date: '2021-06-11', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 23688, parentId: 23666, title: '后端实现', type: '开发', size: 256, date: '2021-06-11', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 23681, parentId: 23688, title: '接口联调', type: '设计', size: 10240, date: '2020-08-22', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 23682, parentId: 23688, title: '需求确认', type: '联调', size: 4086, date: '2021-06-11', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 24555, parentId: null, title: '需求确认', type: '优化', size: 224, date: '2020-08-22', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 24566, parentId: 24555, title: '需求确认', type: '开发', size: 1024, date: '2021-06-11', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 24577, parentId: 24555, title: '测试用例编制', type: '联调', size: 9600, date: '2021-06-11', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
