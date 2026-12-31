<template>
  <div>
    <vxe-button status="primary" @click="loadList1Event">修改1</vxe-button>
    <vxe-button status="primary" @click="loadList2Event">修改2</vxe-button>
    <vxe-button status="primary" @click="loadList3Event">修改3</vxe-button>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'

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
      height: 300,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' }
      ],
      data: []
    }

    return {
      ganttOptions
    }
  },
  methods: {
    loadList1Event () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.loadData([
          { id: 10008, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-04', progress: 10 },
          { id: 10009, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-03', end: '2024-03-08', progress: 17 },
          { id: 10010, title: '方案评审', responsibleBy: '开发工程师', start: '2024-03-05', end: '2024-03-12', progress: 24 },
          { id: 10011, title: '方案设计', responsibleBy: '测试工程师', start: '2024-03-07', end: '2024-03-16', progress: 31 },
          { id: 10012, title: '界面设计', responsibleBy: '开发工程师', start: '2024-03-09', end: '2024-03-20', progress: 38 }
        ])
      }
    },
    loadList2Event () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.loadData([
          { id: 10003, title: '前端实现', responsibleBy: '产品经理', start: '2024-03-11', end: '2024-03-24', progress: 45 },
          { id: 10004, title: '后端实现', responsibleBy: '设计师', start: '2024-03-13', end: '2024-03-28', progress: 52 },
          { id: 10005, title: '接口联调', responsibleBy: '开发工程师', start: '2024-03-15', end: '2024-04-01', progress: 59 },
          { id: 10006, title: '测试用例编制', responsibleBy: '设计师', start: '2024-03-17', end: '2024-04-05', progress: 66 },
          { id: 10007, title: '功能测试', responsibleBy: '测试工程师', start: '2024-03-19', end: '2024-04-09', progress: 73 },
          { id: 10008, title: '性能优化', responsibleBy: '开发工程师', start: '2024-03-21', end: '2024-04-13', progress: 80 },
          { id: 10009, title: '功能验收', responsibleBy: '测试工程师', start: '2024-03-23', end: '2024-04-17', progress: 87 },
          { id: 10010, title: '上线部署', responsibleBy: '开发工程师', start: '2024-03-25', end: '2024-04-21', progress: 94 },
          { id: 10011, title: '文档整理', responsibleBy: '测试工程师', start: '2024-03-27', end: '2024-04-25', progress: 11 },
          { id: 10012, title: '环境搭建', responsibleBy: '开发工程师', start: '2024-03-29', end: '2024-04-29', progress: 18 },
          { id: 10013, title: '数据迁移', responsibleBy: '测试工程师', start: '2024-04-01', end: '2024-05-03', progress: 25 },
          { id: 10014, title: '代码审查', responsibleBy: '开发工程师', start: '2024-04-03', end: '2024-05-07', progress: 32 }
        ])
      }
    },
    loadList3Event () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.loadData([
          { id: 10001, title: '原型设计', responsibleBy: '开发工程师', start: '2024-04-05', end: '2024-05-11', progress: 39 },
          { id: 10002, title: '数据库设计', responsibleBy: '测试工程师', start: '2024-04-07', end: '2024-05-15', progress: 46 },
          { id: 10003, title: '安全测试', responsibleBy: '产品经理', start: '2024-04-09', end: '2024-05-19', progress: 53 },
          { id: 10004, title: '项目立项', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-04', progress: 60 },
          { id: 10005, title: '需求确认', responsibleBy: '开发工程师', start: '2024-03-03', end: '2024-03-08', progress: 67 },
          { id: 10006, title: '方案评审', responsibleBy: '设计师', start: '2024-03-05', end: '2024-03-12', progress: 74 },
          { id: 10007, title: '方案设计', responsibleBy: '测试工程师', start: '2024-03-07', end: '2024-03-16', progress: 81 },
          { id: 10008, title: '界面设计', responsibleBy: '开发工程师', start: '2024-03-09', end: '2024-03-20', progress: 88 },
          { id: 10009, title: '前端实现', responsibleBy: '测试工程师', start: '2024-03-11', end: '2024-03-24', progress: 95 },
          { id: 10010, title: '后端实现', responsibleBy: '开发工程师', start: '2024-03-13', end: '2024-03-28', progress: 12 },
          { id: 10011, title: '接口联调', responsibleBy: '测试工程师', start: '2024-03-15', end: '2024-04-01', progress: 19 },
          { id: 10012, title: '测试用例编制', responsibleBy: '开发工程师', start: '2024-03-17', end: '2024-04-05', progress: 26 },
          { id: 10013, title: '功能测试', responsibleBy: '测试工程师', start: '2024-03-19', end: '2024-04-09', progress: 33 },
          { id: 10014, title: '性能优化', responsibleBy: '开发工程师', start: '2024-03-21', end: '2024-04-13', progress: 40 },
          { id: 10015, title: '功能验收', responsibleBy: '测试工程师', start: '2024-03-23', end: '2024-04-17', progress: 47 },
          { id: 10016, title: '上线部署', responsibleBy: '开发工程师', start: '2024-03-25', end: '2024-04-21', progress: 54 },
          { id: 10017, title: '文档整理', responsibleBy: '测试工程师', start: '2024-03-27', end: '2024-04-25', progress: 61 },
          { id: 10018, title: '环境搭建', responsibleBy: '开发工程师', start: '2024-03-29', end: '2024-04-29', progress: 68 },
          { id: 10019, title: '数据迁移', responsibleBy: '测试工程师', start: '2024-04-01', end: '2024-05-03', progress: 75 },
          { id: 10020, title: '代码审查', responsibleBy: '开发工程师', start: '2024-04-03', end: '2024-05-07', progress: 82 }
        ])
      }
    }
  }
})
</script>
