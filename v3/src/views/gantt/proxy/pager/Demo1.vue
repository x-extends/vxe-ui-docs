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
}

const list = [
  { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 97 },
  { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 76 },
  { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 75 },
  { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 91 },
  { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 91 },
  { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 99 },
  { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 85 },
  { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 90 },
  { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 90 },
  { id: 10010, title: '上线部署', start: '2024-03-12', end: '2024-03-20', progress: 79 },
  { id: 10011, title: '用户验收', start: '2024-03-01', end: '2024-03-04', progress: 89 },
  { id: 10012, title: '性能优化', start: '2024-03-02', end: '2024-03-08', progress: 89 },
  { id: 10013, title: '安全审查', start: '2024-03-08', end: '2024-03-11', progress: 89 },
  { id: 10014, title: '版本复盘', start: '2024-03-12', end: '2024-03-16', progress: 91 },
  { id: 10015, title: '功能测试', start: '2024-03-05', end: '2024-03-06', progress: 81 },
  { id: 10016, title: '灰度发布', start: '2024-03-06', end: '2024-03-11', progress: 77 },
  { id: 10017, title: '需求变更确认', start: '2024-03-08', end: '2024-03-09', progress: 99 },
  { id: 10018, title: '项目总结', start: '2024-03-24', end: '2024-03-26', progress: 73 },
  { id: 10019, title: '培训支持', start: '2024-03-20', end: '2024-03-28', progress: 85 },
  { id: 10020, title: '问题修复', start: '2024-03-23', end: '2024-03-28', progress: 73 },
  { id: 10021, title: '文档编写', start: '2024-03-16', end: '2024-03-25', progress: 90 },
  { id: 10022, title: '环境搭建', start: '2024-03-05', end: '2024-03-24', progress: 100 },
  { id: 10023, title: '运维监控', start: '2024-03-08', end: '2024-03-28', progress: 88 },
  { id: 10024, title: '数据迁移', start: '2024-03-09', end: '2024-03-16', progress: 98 }
]

// 模拟接口
const findPageList = (pageSize: number, currentPage: number) => {
  console.log(`调用查询接口 pageSize=${pageSize} currentPage=${currentPage}`)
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
      taskBarConfig: {
        showProgress: true,
        showContent: true,
        barStyle: {
          round: true,
          bgColor: '#f56565',
          completedBgColor: '#65c16f'
        }
      },
      taskViewConfig: {
        tableStyle: {
          width: 480
        }
      },
      proxyConfig: {
        // showLoading: false, // 关闭加载中
        // response: {
        //   result: 'result', // 配置响应结果列表字段
        //   total: 'page.total' // 配置响应结果总页数字段
        // },
        ajax: {
          query: ({ page }) => {
            // 默认接收 Promise<{ result: [], page: { total: 100 } }>
            return findPageList(page.pageSize, page.currentPage)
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
