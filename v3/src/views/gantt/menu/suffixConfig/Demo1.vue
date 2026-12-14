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
      rowConfig: {
        isCurrent: true
      },
      columnConfig: {
        resizable: true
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
      columns: [
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 98 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 74 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 77 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 91 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 72 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 86 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 96 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 79 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 96 },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 74 }
      ],
      menuConfig: {
        header: {
          options: [
            [
              { code: 'custom1', name: '自定义前缀图标', suffixConfig: { icon: 'vxe-icon-download' } },
              { code: 'custom2', name: '自定义前缀内容', suffixConfig: { content: 'Ctrl+S' } }
            ]
          ]
        },
        body: {
          options: [
            [
              { code: 'custom3', name: '自定义前缀图标', suffixConfig: { icon: 'vxe-icon-download' } },
              { code: 'custom4', name: '自定义前缀内容', suffixConfig: { content: 'Ctrl+S' } }
            ],
            [
              {
                code: 'custom5',
                name: '二级菜单',
                children: [
                  { code: 'custom6', name: '自定义前缀图标', suffixConfig: { icon: 'vxe-icon-download' } },
                  { code: 'custom7', name: '自定义前缀内容', suffixConfig: { content: 'Ctrl+S' } }
                ]
              }
            ]
          ]
        },
        footer: {
          options: [
            [
              { code: 'custom8', name: '前缀图标', suffixConfig: { icon: 'vxe-icon-download' } },
              { code: 'custom9', name: '前缀内容', suffixConfig: { content: 'Ctrl+S' } }
            ]
          ]
        }
      },
      footerData: [
        { title: '合计', start: 111, end: 222 }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    menuClickEvent ({ menu }) {
      VxeUI.modal.alert(`点击了 ${menu.name} 选项`)
    }
  }
})
</script>
