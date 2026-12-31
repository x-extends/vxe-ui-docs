<template>
  <div>
    <vxe-button @click="addEvent">新增</vxe-button>
    <vxe-button @click="reloadEvent">刷新</vxe-button>
    <vxe-button @click="queryEvent">查询</vxe-button>
    <vxe-button @click="batchRemoveEvent">删除</vxe-button>
    <vxe-button @click="setPendingEvent">设置第2行尾标记状态</vxe-button>
    <vxe-button status="success" @click="saveEvent">保存</vxe-button>

    <vxe-gantt ref="ganttRef" v-bind="ganttOptions">
      <template #action="{ row }">
        <vxe-button mode="text" status="warning" @click="pendingRow(row)">标记</vxe-button>
        <vxe-button mode="text" status="error" @click="removeRow(row)">删除</vxe-button>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'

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
    total: number
  }>(resolve => {
    setTimeout(() => {
      resolve({
        result: list.slice((currentPage - 1) * pageSize, currentPage * pageSize),
        total: list.length
      })
    }, 100)
  })
}

// 模拟接口
const findSummary = (queryObj: any) => {
  console.log('调用查询表尾汇总接口', queryObj)
  return new Promise<any[]>(resolve => {
    setTimeout(() => {
      resolve([
        { checkbox: '合计', title: '24 个任务', progress: 82 }
      ])
    }, 100)
  })
}

// 模拟接口
const deleteApi = (removeRecords: RowVO[]) => {
  console.log('调用删除接口', removeRecords)
  return new Promise<void>(resolve => {
    setTimeout(() => {
      console.log(`已删除 ${removeRecords.length} 行`, removeRecords)
      resolve()
    }, 150)
  })
}

// 模拟接口
const saveApiAll = (pendingRecords: RowVO[], removeRecords: RowVO[], insertRecords: RowVO[], updateRecords: RowVO[]) => {
  console.log('调用保存接口', pendingRecords, insertRecords, updateRecords)
  return new Promise<void>(resolve => {
    setTimeout(() => {
      console.log(`标记行 ${pendingRecords.length} 行`, pendingRecords)
      console.log(`删除行 ${removeRecords.length} 行`, removeRecords)
      console.log(`新增行 ${insertRecords.length} 行`, insertRecords)
      console.log(`更新行 ${updateRecords.length} 行`, updateRecords)
      resolve()
    }, 200)
  })
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      keepSource: true,
      showFooter: true,
      height: 600,
      editConfig: {
        trigger: 'click',
        mode: 'row',
        showStatus: true
      },
      pagerConfig: {
        pageSize: 15
      },
      formConfig: {
        items: [
          { field: 'title', title: '任务名称', span: 8, itemRender: { name: 'VxeInput' } },
          { field: 'responsibleBy', title: '负责人', span: 8, itemRender: { name: 'VxeInput' } },
          { field: 'start', title: '开始时间', span: 8, folding: true, itemRender: { name: 'VxeInput' } },
          { field: 'end', title: '结束时间', span: 8, folding: true, itemRender: { name: 'VxeInput' } },
          { field: 'progress', title: '进度', span: 8, folding: true, itemRender: { name: 'VxeInput' } },
          {
            span: 24,
            align: 'center',
            collapseNode: true,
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
          width: 720
        }
      },
      columns: [
        { field: 'checkbox', type: 'checkbox', width: 50 },
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', editRender: { name: 'VxeInput' } },
        { field: 'responsibleBy', title: '负责人', width: 120, editRender: { name: 'VxeInput' } },
        { field: 'start', title: '开始时间', width: 140, editRender: { name: 'VxeDatePicker' } },
        { field: 'end', title: '结束时间', width: 140, editRender: { name: 'VxeDatePicker' } },
        { field: 'progress', title: '进度', width: 110, editRender: { name: 'VxeNumberInput', props: { type: 'integer', min: 0, max: 100 } } },
        { title: '操作', width: 160, slots: { default: 'action' } }
      ],
      proxyConfig: {
        form: true,
        response: {
          result: 'result', // 配置响应结果列表字段
          total: 'total' // 配置响应结果总页数字段
        },
        ajax: {
          query: ({ page, form }) => {
            // 默认接收 Promise<{ result: [], page: { total: 100 } }>
            return findPageList(page.pageSize, page.currentPage, form)
          },
          queryFooter ({ form }) {
            // 默认接收 Promise<any[]>
            return findSummary(form)
          },
          delete: ({ body }) => {
            // 接收 Promise<any>
            return deleteApi(body.removeRecords)
          },
          save: ({ body }) => {
            // 接收 Promise<any>
            return saveApiAll(body.pendingRecords, body.removeRecords, body.insertRecords, body.updateRecords)
          }
        }
      }
    }

    return {
      ganttOptions
    }
  },
  methods: {
    addEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.commitProxy('insert_edit')
      }
    },
    pendingRow (row: RowVO) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.togglePendingRow(row)
      }
    },
    removeRow (row: RowVO) {
      VxeUI.modal.confirm({
        title: '删除提醒',
        content: '请确认要删除该行吗？'
      }).then(type => {
        if (type === 'confirm') {
          const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
          if ($gantt) {
            $gantt.setCheckboxRow(row, true)
            $gantt.commitProxy('remove')
          }
        }
      })
    },
    reloadEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.commitProxy('reload')
      }
    },
    queryEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.commitProxy('query')
      }
    },
    batchRemoveEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.commitProxy('delete')
      }
    },
    setPendingEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        const row = $gantt.getData(1)
        $gantt.setPendingRow(row, true)
      }
    },
    saveEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.commitProxy('save')
      }
    }
  }
})
</script>
