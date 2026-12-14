<template>
  <div>
    <vxe-gantt v-bind="ganttOptions" @menu-click="menuClickEvent"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      showFooter: true,
      height: 400,
      rowConfig: {
        isCurrent: true
      },
      columnConfig: {
        resizable: true
      },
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
      columns: [
        { type: 'checkbox', field: 'checkbox', width: 60 },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 96 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 83 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 93 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 95 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 99 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 79 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 86 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 99 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 71 },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 85 }
      ],
      menuConfig: {
        header: {
          options: [
            [
              { code: 'exportAll', name: '导出所有.csv', prefixConfig: { icon: 'vxe-icon-download' } },
              { code: 'download', name: '下载（无权限显示）', permissionCode: 'UserDownloadPage' }
            ]
          ]
        },
        body: {
          options: [
            [
              { code: 'copy', name: '复制内容（无权限显示）', permissionCode: 'CopyUserBtn1', prefixConfig: { icon: 'vxe-icon-copy' } },
              { code: 'clear', name: '清除内容（无权限操作）', permissionCode: 'DeleteUserBtn1' },
              { code: 'reload', name: '刷新表格' }
            ],
            [
              {
                code: 'fixed',
                name: '冻结列',
                children: [
                  { code: 'cancelFixed', name: '取消冻结', permissionCode: 'UserManagePage' },
                  { code: 'fixedLeft', name: '冻结在左侧（无权限操作）', permissionCode: 'AddUserBtn1', prefixConfig: { icon: 'vxe-icon-fixed-left' } },
                  { code: 'fixedRight', name: '冻结在右侧', prefixConfig: { icon: 'vxe-icon-fixed-right' } }
                ]
              }
            ],
            [
              { code: 'myPrint', name: '打印', prefixConfig: { icon: 'vxe-icon-print' } },
              { code: 'myExport', name: '导出.csv', prefixConfig: { icon: 'vxe-icon-download' } }
            ]
          ]
        },
        footer: {
          options: [
            [
              { code: 'exportAll', name: '导出所有.csv', prefixConfig: { icon: 'vxe-icon-download' } },
              { code: 'download', name: '下载（无权限显示）', permissionCode: 'UserDownloadPage' }
            ]
          ]
        }
      },
      footerData: [
        { checkbox: '合计', title: 135 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    menuClickEvent ({ menu }: { menu: { code: string } }) {
      VxeUI.modal.message({ content: `点击了 ${menu.code}`, status: 'success' })
      console.log('触发 menu-click')
    }
  }
})
</script>
