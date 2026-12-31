<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #name_edit="{ row }">
        <vxe-input v-model="row.title"></vxe-input>
      </template>
      <template #nickname_edit="{ row }">
        <vxe-input v-model="row.description"></vxe-input>
      </template>
      <template #role_edit="{ row }">
        <vxe-input v-model="row.responsibleBy"></vxe-input>
      </template>
      <template #address_edit="{ row }">
        <vxe-input v-model="row.description"></vxe-input>
      </template>
    </vxe-gantt>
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
}

// 模拟后台接口
const fetchApi = (currentPage: number, pageSize: number) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const list: RowVO[] = [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-04', progress: 75 },
        { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 92 },
        { id: 10003, title: '方案设计', start: '2024-03-03', end: '2024-03-11', progress: 80 },
        { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 88 },
        { id: 10005, title: '界面设计', start: '2024-03-08', end: '2024-03-15', progress: 100 },
        { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 89 },
        { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 95 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 96 },
        { id: 10009, title: '测试用例编制', start: '2024-03-19', end: '2024-03-20', progress: 85 },
        { id: 10010, title: '上线部署', start: '2024-03-12', end: '2024-03-20', progress: 87 },
        { id: 10011, title: '用户验收', start: '2024-03-01', end: '2024-03-04', progress: 99 },
        { id: 10012, title: '性能优化', start: '2024-03-02', end: '2024-03-08', progress: 83 },
        { id: 10013, title: '安全审查', start: '2024-03-08', end: '2024-03-11', progress: 95 },
        { id: 10014, title: '版本复盘', start: '2024-03-12', end: '2024-03-16', progress: 74 },
        { id: 10015, title: '功能验收', start: '2024-03-05', end: '2024-03-06', progress: 94 },
        { id: 10016, title: '灰度发布', start: '2024-03-06', end: '2024-03-11', progress: 70 },
        { id: 10017, title: '需求变更确认', start: '2024-03-08', end: '2024-03-09', progress: 98 },
        { id: 10018, title: '项目总结', start: '2024-03-24', end: '2024-03-26', progress: 84 },
        { id: 10019, title: '培训支持', start: '2024-03-20', end: '2024-03-28', progress: 71 },
        { id: 10020, title: '问题修复', start: '2024-03-23', end: '2024-03-28', progress: 92 },
        { id: 10021, title: '文档编写', start: '2024-03-16', end: '2024-03-25', progress: 73 },
        { id: 10022, title: '环境搭建', start: '2024-03-05', end: '2024-03-24', progress: 98 },
        { id: 10023, title: '运维监控', start: '2024-03-08', end: '2024-03-28', progress: 79 },
        { id: 10024, title: '数据迁移', start: '2024-03-09', end: '2024-03-16', progress: 83 }
      ]
      resolve({
        page: {
          total: list.length
        },
        result: list.slice((currentPage - 1) * pageSize, currentPage * pageSize)
      })
    }, 100)
  })
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      height: 500,
      columnConfig: {
        resizable: true
      },
      pagerConfig: {
        enabled: true,
        pageSize: 15
      },
      toolbarConfig: {
        // 方式1
        refresh: true,
        buttons: [
          // 方式2
          { name: '自定义刷新按钮', code: 'refresh', round: true, status: 'primary' }
        ],
        tools: [
          // 方式3
          { name: '自定义刷新按钮', code: 'refresh', status: 'success' }
        ]
      },
      proxyConfig: {
        response: {
          result: 'result',
          total: 'page.total'
        },
        ajax: {
          // 接收 Promise
          query: ({ page }) => {
            return fetchApi(page.currentPage, page.pageSize)
          }
        }
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ]
    }

    return {
      ganttOptions
    }
  }
})
</script>
