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
  title: string
  start: string
  end: string
  progress: number
  responsibleBy: string
}

const list = [
  { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-04', progress: 96, responsibleBy: '项目经理' },
  { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 84, responsibleBy: '前端工程师' },
  { id: 10003, title: '方案设计', start: '2024-03-03', end: '2024-03-11', progress: 100, responsibleBy: '后端工程师' },
  { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 76, responsibleBy: '测试工程师' },
  { id: 10005, title: '界面设计', start: '2024-03-08', end: '2024-03-15', progress: 73, responsibleBy: '项目经理' },
  { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 96, responsibleBy: '前端工程师' },
  { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 82, responsibleBy: '后端工程师' },
  { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 92, responsibleBy: '测试工程师' },
  { id: 10009, title: '测试用例编制', start: '2024-03-19', end: '2024-03-20', progress: 94, responsibleBy: '项目经理' },
  { id: 10010, title: '上线部署', start: '2024-03-12', end: '2024-03-20', progress: 73, responsibleBy: '前端工程师' },
  { id: 10011, title: '用户验收', start: '2024-03-01', end: '2024-03-04', progress: 82, responsibleBy: '后端工程师' },
  { id: 10012, title: '性能优化', start: '2024-03-02', end: '2024-03-08', progress: 79, responsibleBy: '测试工程师' },
  { id: 10013, title: '安全审查', start: '2024-03-08', end: '2024-03-11', progress: 79, responsibleBy: '项目经理' },
  { id: 10014, title: '版本复盘', start: '2024-03-12', end: '2024-03-16', progress: 87, responsibleBy: '前端工程师' },
  { id: 10015, title: '功能验收', start: '2024-03-05', end: '2024-03-06', progress: 70, responsibleBy: '后端工程师' },
  { id: 10016, title: '灰度发布', start: '2024-03-06', end: '2024-03-11', progress: 87, responsibleBy: '测试工程师' },
  { id: 10017, title: '需求变更确认', start: '2024-03-08', end: '2024-03-09', progress: 76, responsibleBy: '项目经理' },
  { id: 10018, title: '项目总结', start: '2024-03-24', end: '2024-03-26', progress: 89, responsibleBy: '前端工程师' },
  { id: 10019, title: '培训支持', start: '2024-03-20', end: '2024-03-28', progress: 87, responsibleBy: '后端工程师' },
  { id: 10020, title: '问题修复', start: '2024-03-23', end: '2024-03-28', progress: 99, responsibleBy: '测试工程师' },
  { id: 10021, title: '文档编写', start: '2024-03-16', end: '2024-03-25', progress: 71, responsibleBy: '项目经理' },
  { id: 10022, title: '环境搭建', start: '2024-03-05', end: '2024-03-24', progress: 100, responsibleBy: '前端工程师' },
  { id: 10023, title: '运维监控', start: '2024-03-08', end: '2024-03-28', progress: 98, responsibleBy: '后端工程师' },
  { id: 10024, title: '数据迁移', start: '2024-03-09', end: '2024-03-16', progress: 95, responsibleBy: '测试工程师' }
]

// 模拟接口
const findPageList = (pageSize: number, currentPage: number, queryObj: any) => {
  console.log(`调用查询接口 pageSize=${pageSize} currentPage=${currentPage}`, queryObj)
  return new Promise<{
    result: RowVO[]
    page: {
      total: number
    }
  }>(resolve => {
    setTimeout(() => {
      resolve({
        result: list.slice((currentPage - 1) * pageSize, currentPage * pageSize),
        page: {
          total: list.length
        }
      })
    }, 100)
  })
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      height: 500,
      pagerConfig: {},
      formConfig: {
        items: [
          { field: 'title', title: '任务名称', span: 8, itemRender: { name: 'VxeInput' } },
          {
            field: 'responsibleBy',
            title: '负责人',
            span: 8,
            itemRender: {
              name: 'VxeSelect',
              options: [
                { label: '项目经理', value: '项目经理' },
                { label: '前端工程师', value: '前端工程师' },
                { label: '后端工程师', value: '后端工程师' },
                { label: '测试工程师', value: '测试工程师' }
              ],
              changeToSubmit: true
            }
          },
          { field: 'start', title: '开始时间', span: 8, itemRender: { name: 'VxeDatePicker', changeToSubmit: true } },
          { field: 'end', title: '结束时间', span: 8, itemRender: { name: 'VxeDatePicker', changeToSubmit: true } },
          { field: 'progress', title: '进度', span: 8, itemRender: { name: 'VxeNumberInput', props: { type: 'integer' }, changeToSubmit: true } },
          {
            span: 24,
            align: 'center',
            itemRender: {
              name: 'VxeButtonGroup',
              options: [
                { type: 'submit', content: '搜索', status: 'primary' },
                { type: 'reset', content: '重置' }
              ]
            }
          }
        ]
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
      proxyConfig: {
        // 启用表单代理
        form: true,
        formOptions: {
          // 代理表单提交模式
          submitMode: 'query',
          // 代理表单的重置方式
          resetMode: 'reset_form'
        },
        ajax: {
          query: ({ page, form }) => {
            return findPageList(page.pageSize, page.currentPage, form)
          }
        }
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 },
        { field: 'progress', title: '进度', width: 100 },
        { field: 'responsibleBy', title: '负责人', width: 120 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
