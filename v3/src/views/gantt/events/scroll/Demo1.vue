<template>
  <div>
    <vxe-gantt
      v-bind="ganttOptions"
      @scroll="scrollEvent">
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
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
        { field: 'title', title: '任务名称', minWidth: 400 },
        { field: 'responsibleBy', title: '负责人', minWidth: 300 }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10005, title: '界面设计', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10006, title: '前端实现', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10007, title: '后端实现', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10008, title: '接口联调', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10009, title: '测试用例编制', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100010, title: '功能测试', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100011, title: '性能优化', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100012, title: '功能验收', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100013, title: '上线部署', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100014, title: '文档整理', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100015, title: '环境搭建', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100016, title: '数据迁移', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100017, title: '代码审查', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100018, title: '原型设计', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100019, title: '数据库设计', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100020, title: '安全测试', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100020, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100021, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100022, title: '方案评审', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100023, title: '方案设计', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100024, title: '界面设计', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100025, title: '前端实现', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100026, title: '后端实现', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100027, title: '接口联调', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100028, title: '测试用例编制', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }
    return {
      ganttOptions
    }
  },
  methods: {
    scrollEvent ({ direction, isLeft, isRight, isTop, isBottom }) {
      console.log(`方向 ${direction}`)
      if (isLeft) {
        console.log('触碰到左侧')
      }
      if (isRight) {
        console.log('触碰到右侧')
      }
      if (isTop) {
        console.log('触碰到顶部')
      }
      if (isBottom) {
        console.log('触碰到底部')
      }
    }
  }
})
</script>
