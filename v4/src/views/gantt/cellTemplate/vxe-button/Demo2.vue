<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="tsx" setup>
import { ref, reactive } from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import { VxeUI, VxeButtonPropTypes } from 'vxe-pc-ui'

interface RowVO {
  id: number
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

const downBtns = ref<VxeButtonPropTypes.Options>([
  { name: '1', content: '下拉按钮1' },
  { name: '2', content: '下拉按钮2' },
  { name: '3', content: '下拉按钮3' }
])

const dropdownClickEvent = (params, row) => {
  VxeUI.modal.message({
    content: `点击了 ${params.name} id=${row.id}`,
    status: 'success'
  })
}

const viewEvent = () => {
  VxeUI.modal.message({
    content: '点击了查看',
    status: 'success'
  })
}

const delEvent = () => {
  VxeUI.modal.confirm({
    title: '操作提示',
    content: '请您确认是否删除？'
  })
}

const downloadEvent = () => {
  VxeUI.modal.message({
    content: '点击了下载',
    status: 'success'
  })
}

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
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
  rowConfig: {
    keyField: 'id'
  },
  columns: [
    { type: 'seq', width: 70 },
    { field: 'title', title: '任务名称', minWidth: 200 },
    {
      title: '按钮1',
      width: 200,
      slots: {
        default: () => {
          return <span>
            <vxe-button mode="text" onClick={viewEvent}>查看</vxe-button>
            <vxe-button mode="text" status="error" onClick={delEvent}>删除</vxe-button>
            <vxe-button
              mode="text"
              content="更多"
              v-slots={
                {
                  dropdowns () {
                    return [
                      <vxe-button mode="text" onClick={downloadEvent}>下载</vxe-button>,
                      <vxe-button mode="text">导出数据</vxe-button>,
                      <vxe-button mode="text">导入数据</vxe-button>
                    ]
                  }
                }
              }>
            </vxe-button>
          </span>
        }
      }
    },
    {
      title: '按钮2',
      width: 140,
      slots: {
        default: ({ row }) => {
          return <vxe-button mode="text" content="配置式下拉" options={downBtns.value} onDropdownClick={(params) => dropdownClickEvent(params, row)}></vxe-button>
        }
      }
    }
  ],
  data: [
    { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师' },
    { id: 10002, title: '需求确认', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师' },
    { id: 10003, title: '方案评审', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理' },
    { id: 10004, title: '方案设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理' },
    { id: 10005, title: '界面设计', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师' },
    { id: 10006, title: '前端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师' },
    { id: 10007, title: '后端实现', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '测试工程师' },
    { id: 10008, title: '接口联调', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师' },
    { id: 10009, title: '测试用例编制', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '开发工程师' },
    { id: 100010, title: '功能测试', start: '2024-03-01', end: '2024-03-05', progress: 50, responsibleBy: '产品经理' }
  ]
})
</script>
