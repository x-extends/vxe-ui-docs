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
  title: string
  type: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      showOverflow: true,
      border: 'outer',
      stripe: true,
      height: 400,
      rowConfig: {
        useKey: true,
        isHover: true,
        isCurrent: true
      },
      columnConfig: {
        resizable: true
      },
      treeConfig: {
        transform: true,
        showLine: true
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
        { field: 'title', minWidth: 200, treeNode: true },
        {
          field: 'type',
          title: 'Type',
          width: 100,
          sortable: true,
          filters: [
            { label: '加急', value: 'p0' },
            { label: '高', value: 'p1' },
            { label: '中', value: 'p2' },
            { label: '低', value: 'p3' }
          ],
          cellRender: {
            name: 'FormatSelect',
            options: [
              { label: '加急', value: 'p0' },
              { label: '高', value: 'p1' },
              { label: '中', value: 'p2' },
              { label: '低', value: 'p3' }
            ]
          }
        },
        { field: 'start', title: '开始时间', width: 100, sortable: true },
        { field: 'end', title: '结束时间', width: 100, sortable: true },
        { field: 'progress', title: '进度(%)', width: 80, sortable: true }
      ],
      data: [
        { id: 10001, parentId: null, title: '项目启动', type: 'p0', start: '2024-02-27', end: '2024-03-04', progress: 77 },
        { id: 10002, parentId: 10001, title: '需求调研', type: 'p1', start: '2024-03-03', end: '2024-03-08', progress: 80 },
        { id: 10003, parentId: null, title: '产品设计', type: 'p1', start: '2024-03-03', end: '2024-03-11', progress: 89 },
        { id: 10004, parentId: 10003, title: '原型评审', type: 'p3', start: '2024-03-05', end: '2024-03-11', progress: 75 },
        { id: 10005, parentId: 10003, title: 'UI 设计', type: 'p3', start: '2024-03-08', end: '2024-03-15', progress: 73 },
        { id: 10006, parentId: 10003, title: '前端开发', type: 'p2', start: '2024-03-10', end: '2024-03-21', progress: 90 },
        { id: 10007, parentId: 10005, title: '后端开发', type: 'p2', start: '2024-03-15', end: '2024-03-24', progress: 95 },
        { id: 10008, parentId: null, title: '接口联调', type: 'p2', start: '2024-03-20', end: '2024-03-29', progress: 95 },
        { id: 10009, parentId: 10008, title: '测试用例编写', type: 'p3', start: '2024-03-19', end: '2024-03-20', progress: 96 },
        { id: 10010, parentId: 10008, title: '上线部署', type: 'p1', start: '2024-03-12', end: '2024-03-20', progress: 73 },
        { id: 10011, parentId: 10008, title: '用户验收', type: 'p1', start: '2024-03-01', end: '2024-03-04', progress: 72 },
        { id: 10012, parentId: null, title: '性能优化', type: 'p2', start: '2024-03-02', end: '2024-03-08', progress: 95 },
        { id: 10013, parentId: 10010, title: '安全审查', type: 'p3', start: '2024-03-08', end: '2024-03-11', progress: 95 },
        { id: 10014, parentId: 10010, title: '版本复盘', type: 'p3', start: '2024-03-12', end: '2024-03-16', progress: 83 },
        { id: 10015, parentId: 10011, title: '功能测试', type: 'p1', start: '2024-03-05', end: '2024-03-06', progress: 78 },
        { id: 10016, parentId: 10011, title: '灰度发布', type: 'p2', start: '2024-03-06', end: '2024-03-11', progress: 79 },
        { id: 10017, parentId: 10011, title: '需求变更确认', type: 'p2', start: '2024-03-08', end: '2024-03-09', progress: 97 },
        { id: 10018, parentId: null, title: '项目总结', type: 'p1', start: '2024-03-24', end: '2024-03-26', progress: 91 },
        { id: 10019, parentId: 10018, title: '培训支持', type: 'p1', start: '2024-03-20', end: '2024-03-28', progress: 98 },
        { id: 10020, parentId: 10018, title: '问题修复', type: 'p3', start: '2024-03-23', end: '2024-03-28', progress: 88 },
        { id: 10021, parentId: 10018, title: '文档编写', type: 'p1', start: '2024-03-16', end: '2024-03-25', progress: 70 },
        { id: 10022, parentId: null, title: '环境搭建', type: 'p1', start: '2024-03-05', end: '2024-03-24', progress: 77 },
        { id: 10023, parentId: null, title: '运维监控', type: 'p2', start: '2024-03-08', end: '2024-03-28', progress: 91 },
        { id: 10024, parentId: 10023, title: '数据迁移', type: 'p3', start: '2024-03-09', end: '2024-03-16', progress: 89 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
