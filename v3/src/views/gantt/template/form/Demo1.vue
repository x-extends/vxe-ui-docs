<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #form>
        <vxe-form v-bind="formOptions" @submit="submitEvent" @reset="resetEvent"></vxe-form>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttProps } from 'vxe-gantt'
import { VxeUI, VxeFormProps } from 'vxe-pc-ui'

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
      showOverflow: true,
      border: true,
      height: 500,
      taskBarConfig: {
        showProgress: true,
        showContent: true
      },
      columns: [
        { field: 'title', title: '任务名称', minWidth: 140 },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目启动', start: '2024-03-01', end: '2024-03-04', progress: 81 },
        { id: 10002, title: '需求调研', start: '2024-03-03', end: '2024-03-08', progress: 81 },
        { id: 10003, title: '产品设计', start: '2024-03-03', end: '2024-03-11', progress: 97 },
        { id: 10004, title: '原型评审', start: '2024-03-05', end: '2024-03-11', progress: 79 },
        { id: 10005, title: 'UI 设计', start: '2024-03-08', end: '2024-03-15', progress: 95 },
        { id: 10006, title: '前端开发', start: '2024-03-10', end: '2024-03-21', progress: 78 },
        { id: 10007, title: '后端开发', start: '2024-03-15', end: '2024-03-24', progress: 73 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 87 },
        { id: 10009, title: '测试用例编写', start: '2024-03-19', end: '2024-03-20', progress: 86 },
        { id: 10010, title: '功能测试', start: '2024-03-12', end: '2024-03-20', progress: 93 }
      ]
    }

    const formOptions: VxeFormProps = {
      titleWidth: 'auto',
      data: {
        title: 'test1',
        start: '',
        end: '',
        progress: 88
      },
      items: [
        { field: 'name', title: '名称', itemRender: { name: 'VxeInput' } },
        { field: 'age', title: '年龄', itemRender: { name: 'VxeNumberInput', props: { type: 'integer' } } },
        {
          itemRender: {
            name: 'VxeButtonGroup',
            options: [
              { type: 'submit', content: '提交', status: 'primary' },
              { type: 'reset', content: '重置' }
            ]
          }
        }
      ]
    }

    return {
      ganttOptions,
      formOptions
    }
  },
  methods: {
    submitEvent () {
      VxeUI.modal.message({ content: '保存成功', status: 'success' })
    },
    resetEvent () {
      VxeUI.modal.message({ content: '重置事件', status: 'info' })
    }
  }
})
</script>
