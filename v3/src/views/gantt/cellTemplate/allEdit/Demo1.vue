<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #name_default="{ row }">
        <vxe-input v-model="row.title"></vxe-input>
      </template>
      <template #nickname_default="{ row }">
        <vxe-input v-model="row.description"></vxe-input>
      </template>
      <template #role_default="{ row }">
        <vxe-input v-model="row.responsibleBy"></vxe-input>
      </template>
      <template #age_default="{ row }">
        <vxe-number-input v-model="row.progress"></vxe-number-input>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  description: string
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
      height: 400,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 200, slots: { default: 'name_default' } },
        { field: 'description', title: '备注', width: 300, slots: { default: 'nickname_default' } },
        { field: 'responsibleBy', title: '负责人', width: 300, slots: { default: 'role_default' } },
        { field: 'progress', title: '进度', width: 140, slots: { default: 'age_default' } }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', description: '编写需求说明' },
        { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', description: '完成原型评审' },
        { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', description: '待方案确认' },
        { id: 10004, title: '方案设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', description: '涉及两个模块' },
        { id: 10005, title: '界面设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', description: '已完成自测' },
        { id: 10006, title: '前端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', description: '编写需求说明' },
        { id: 10007, title: '后端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', description: '完成原型评审' },
        { id: 10008, title: '接口联调', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', description: '待方案确认' },
        { id: 10009, title: '测试用例编制', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', description: '涉及两个模块' },
        { id: 10010, title: '功能测试', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', description: '已完成自测' },
        { id: 10011, title: '性能优化', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', description: '编写需求说明' },
        { id: 10012, title: '功能验收', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', description: '完成原型评审' },
        { id: 10013, title: '上线部署', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', description: '待方案确认' },
        { id: 10014, title: '文档整理', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', description: '涉及两个模块' },
        { id: 10015, title: '环境搭建', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', description: '已完成自测' },
        { id: 10016, title: '数据迁移', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', description: '编写需求说明' },
        { id: 10017, title: '代码审查', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', description: '完成原型评审' },
        { id: 10018, title: '原型设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理', description: '待方案确认' },
        { id: 10019, title: '数据库设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师', description: '涉及两个模块' },
        { id: 10020, title: '安全测试', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师', description: '已完成自测' }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
