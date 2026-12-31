<template>
  <div>
    最大高度：
    <vxe-radio-group v-model="ganttOptions.filterConfig.maxHeight">
      <vxe-radio-button :checked-value="200" content="200px"></vxe-radio-button>
      <vxe-radio-button :checked-value="300" content="300px"></vxe-radio-button>
      <vxe-radio-button :checked-value="500" content="500px"></vxe-radio-button>
    </vxe-radio-group>
    挂载到 body 中：<vxe-switch v-model="ganttOptions.filterConfig.transfer"></vxe-switch>

    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeWithRequired } from 'vxe-table'

import type { VxeGanttProps } from 'vxe-gantt'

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
    const ganttOptions: VxeWithRequired<VxeGanttProps<RowVO>, 'filterConfig'> = {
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
      height: 300,
      filterConfig: {
        maxHeight: 200
      },
      columns: [
        { field: 'id', title: 'ID' },
        {
          field: 'title',
          title: '任务名称',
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
          filterMultiple: false,
          filters: [
            { label: '开发工程师', value: '开发工程师' },
            { label: '测试工程师', value: '测试工程师' },
            { label: '产品经理', value: '产品经理' },
            { label: '设计师', value: '设计师' }
          ]
        },
        {
          field: 'progress',
          title: '进度',
          filters: [
            { label: '50%', value: 50 },
            { label: '70%', value: 70 },
            { label: '90%', value: 90 }
          ]
        }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10005, title: '界面设计', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 10006, title: '前端实现', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10007, title: '后端实现', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 10008, title: '接口联调', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 10009, title: '测试用例编制', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 100010, title: '功能测试', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100011, title: '性能优化', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 100012, title: '功能验收', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 100013, title: '上线部署', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 100014, title: '文档整理', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100015, title: '环境搭建', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 100016, title: '数据迁移', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 90 },
        { id: 100017, title: '代码审查', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 35 },
        { id: 100018, title: '原型设计', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100019, title: '数据库设计', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 70 },
        { id: 100020, title: '安全测试', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 90 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
