<template>
  <div>
    <vxe-gantt v-bind="ganttOptions" @toolbar-button-click="toolbarButtonClickEvent">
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
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

// 模拟后台接口
const fetchApi = (currentPage: number, pageSize: number) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const list = [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10004, title: '方案设计', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10005, title: '界面设计', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10006, title: '前端实现', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10007, title: '后端实现', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10008, title: '接口联调', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10009, title: '测试用例编制', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100010, title: '功能测试', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100011, title: '性能优化', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100012, title: '功能验收', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 100013, title: '上线部署', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 }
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

// 模拟后台接口
const delApi = (removeRecords: RowVO[]) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        result: [],
        msg: `delete，${removeRecords.length}条`
      })
    }, 100)
  })
}

// 模拟后台接口
const saveApi = (insertRecords: RowVO[]) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        result: [],
        msg: `success, ${insertRecords.length}条`
      })
    }, 100)
  })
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
      keepSource: true,
      height: 500,
      columnConfig: {
        resizable: true
      },
      pagerConfig: {
        enabled: true,
        pageSize: 15
      },
      editConfig: {
        trigger: 'click',
        mode: 'row',
        showStatus: true
      },
      toolbarConfig: {
        buttons: [
          { name: '新增', code: 'myAdd', status: 'primary' },
          { name: '删除', code: 'myDel', status: 'error' },
          { name: '保存', code: 'mySave', status: 'success' }
        ],
        tools: [
          { code: 'zoom', icon: 'vxe-icon-fullscreen', circle: true },
          { code: 'custom', icon: 'vxe-icon-custom-column', circle: true },
          { code: 'refresh', icon: 'vxe-icon-repeat', circle: true }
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
          },
          // body 对象： { removeRecords }
          delete: ({ body }) => {
            return delApi(body.removeRecords)
          },
          // body 对象： { insertRecords, updateRecords, removeRecords, pendingRecords }
          save: ({ body }) => {
            return saveApi(body.insertRecords)
          }
        }
      },
      columns: [
        { type: 'checkbox', width: 50 },
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', editRender: { autofocus: '.vxe-input--inner' }, slots: { edit: 'name_edit' } },
        { field: 'responsibleBy', title: '负责人', editRender: {}, slots: { edit: 'role_edit' } }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    toolbarButtonClickEvent (params) {
      console.log(params.code)
    }
  }
})
</script>
