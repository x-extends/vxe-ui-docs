<template>
  <div>
    线颜色：<vxe-color-picker v-model="lineColor" :colors="colorList" clearable></vxe-color-picker>

    <vxe-gantt
      v-bind="ganttOptions"
      :style="{
        '--vxe-ui-table-tree-node-line-color': lineColor
      }"
    >
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  parentId: number | null
  title: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const lineColor: string = '#FF0000'

    const colorList: string[] = [
      '#DC143C', '#FF1493', '#FF00FF', '#9932CC', '#6A5ACD',
      '#0000FF', '#00008B', '#778899', '#1E90FF', '#00BFFF',
      '#5F9EA0', '#00FFFF', '#008080', '#7FFFAA', '#3CB371',
      '#8FBC8F', '#008000', '#7CFC00', '#556B2F', '#FFFFE0',
      '#FFFF00', '#808000', '#EEE8AA', '#FFD700', '#FFA500',
      '#FF4500', '#FA8072', '#FF0000', '#800000', '#C0C0C0'
    ]

    const ganttOptions: VxeGanttProps<RowVO> = {
      showOverflow: true,
      border: 'outer',
      rowConfig: {
        useKey: true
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
        { field: 'title', title: '任务名称', treeNode: true },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 },
        { field: 'progress', title: '进度(%)', width: 80 }
      ],
      data: [
        { id: 10001, parentId: null, title: '项目启动', start: '2024-02-27', end: '2024-03-04', progress: 100 },
        { id: 10002, parentId: 10001, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 93 },
        { id: 10003, parentId: null, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 81 },
        { id: 10004, parentId: 10003, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 89 },
        { id: 10005, parentId: 10003, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 71 },
        { id: 10006, parentId: 10003, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 84 },
        { id: 10007, parentId: 10005, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 85 },
        { id: 10008, parentId: null, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 83 },
        { id: 10009, parentId: 10008, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 72 },
        { id: 10010, parentId: 10008, title: '上线部署', start: '2024-03-12', end: '2024-03-20', progress: 70 },
        { id: 10011, parentId: 10008, title: '用户验收', start: '2024-03-01', end: '2024-03-04', progress: 87 },
        { id: 10012, parentId: null, title: '性能优化', start: '2024-03-02', end: '2024-03-08', progress: 92 },
        { id: 10013, parentId: 10010, title: '安全审查', start: '2024-03-08', end: '2024-03-11', progress: 94 },
        { id: 10014, parentId: 10010, title: '版本复盘', start: '2024-03-12', end: '2024-03-16', progress: 100 },
        { id: 10015, parentId: 10011, title: '功能测试', start: '2024-03-05', end: '2024-03-06', progress: 90 },
        { id: 10016, parentId: 10011, title: '灰度发布', start: '2024-03-06', end: '2024-03-11', progress: 90 },
        { id: 10017, parentId: 10011, title: '需求变更确认', start: '2024-03-08', end: '2024-03-09', progress: 84 },
        { id: 10018, parentId: null, title: '项目总结', start: '2024-03-24', end: '2024-03-26', progress: 75 },
        { id: 10019, parentId: 10018, title: '培训支持', start: '2024-03-20', end: '2024-03-28', progress: 78 },
        { id: 10020, parentId: 10018, title: '问题修复', start: '2024-03-23', end: '2024-03-28', progress: 91 },
        { id: 10021, parentId: 10018, title: '文档编写', start: '2024-03-16', end: '2024-03-25', progress: 71 },
        { id: 10022, parentId: null, title: '环境搭建', start: '2024-03-05', end: '2024-03-24', progress: 75 },
        { id: 10023, parentId: null, title: '运维监控', start: '2024-03-08', end: '2024-03-28', progress: 71 },
        { id: 10024, parentId: 10023, title: '数据迁移', start: '2024-03-09', end: '2024-03-16', progress: 91 }
      ]
    }

    return {
      lineColor,
      colorList,
      ganttOptions
    }
  }
})
</script>
