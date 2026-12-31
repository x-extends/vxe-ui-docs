<template>
  <div>
    <vxe-switch v-model="filterConfig.showIcon"></vxe-switch>
    <vxe-button @click="openFilters('name')">弹出 name</vxe-button>
    <vxe-button @click="openFilters('role')">弹出 role</vxe-button>
    <vxe-button @click="closeFilters()">关闭筛选</vxe-button>
    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTablePropTypes } from 'vxe-table'

import { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  num: string
  num2: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const filterConfig: VxeTablePropTypes.FilterConfig<RowVO> = {
      showIcon: true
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
      height: 400,
      filterConfig,
      columns: [
        { type: 'seq', width: 70 },
        {
          field: 'title',
          title: '任务名称',
          minWidth: 400,
          filters: [
            { label: '项目立项', value: '项目立项' },
            { label: '需求确认', value: '需求确认' },
            { label: '方案评审', value: '方案评审' },
            { label: '方案设计', value: '方案设计' }
          ]
        },
        {
          field: 'responsibleBy',
          title: '负责人',
          minWidth: 200,
          filters: [
            { label: '开发工程师', value: '开发工程师' },
            { label: '测试工程师', value: '测试工程师' },
            { label: '产品经理', value: '产品经理' },
            { label: '设计师', value: '设计师' }
          ]
        },
        { field: 'attr1', title: 'Attr1', width: 400 },
        { field: 'attr2', title: 'Attr2', width: 400 }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', num: '3.8', num2: '3.8', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', num: '511', num2: '511', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', num: '12.8', num2: '12.8', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', num: '103', num2: '103', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10005, title: '界面设计', responsibleBy: '开发工程师', num: '56', num2: '56', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10006, title: '前端实现', responsibleBy: '设计师', num: '49', num2: '49', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10007, title: '后端实现', responsibleBy: '测试工程师', num: '400.9', num2: '400.9', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10008, title: '接口联调', responsibleBy: '开发工程师', num: '5000', num2: '5000', start: '2024-03-01', end: '2024-03-05', progress: 90 }
      ]
    }

    return {
      ganttOptions,
      filterConfig
    }
  },
  methods: {
    openFilters (field: string) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        // 打开筛选
        $gantt.openFilter(field)
      }
    },
    closeFilters () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        // 关闭筛选
        $gantt.closeFilter()
      }
    }
  }
})
</script>
