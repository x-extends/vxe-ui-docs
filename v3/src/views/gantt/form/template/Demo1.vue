<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #form>
        <vxe-form ref="formRef" v-bind="formOptions">
          <template #action>
            <vxe-button status="primary" @click="searchEvent">搜索</vxe-button>
            <vxe-button @click="resetEvent">重置</vxe-button>
          </template>
        </vxe-form>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeFormProps, VxeFormInstance } from 'vxe-pc-ui'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
  progress: number
}

interface FormDataVO {
  title: string
  start: string
  end: string
}

const formOptions: VxeFormProps<FormDataVO> = {
  titleWidth: 'auto',
  data: {
    title: '',
    start: '',
    end: ''
  },
  items: [
    { field: 'title', title: '任务名称', itemRender: { name: 'VxeInput' } },
    { field: 'start', title: '开始时间', itemRender: { name: 'VxeInput' } },
    { field: 'end', title: '结束时间', itemRender: { name: 'VxeInput' } },
    { slots: { default: 'action' } }
  ]
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      height: 500,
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
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称' },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 },
        { field: 'progress', title: '进度', width: 100 }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-04', progress: 86 },
        { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 82 },
        { id: 10003, title: '方案设计', start: '2024-03-03', end: '2024-03-11', progress: 93 },
        { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 76 },
        { id: 10005, title: '界面设计', start: '2024-03-08', end: '2024-03-15', progress: 74 },
        { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 88 },
        { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 81 },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 95 }
      ]
    }

    return {
      ganttOptions,
      formOptions
    }
  },
  methods: {
    searchEvent () {
      console.log('search form', this.formOptions.data)
    },
    resetEvent () {
      const $form = this.$refs.formRef as VxeFormInstance
      if ($form) {
        $form.reset()
      }
      console.log('reset form')
    }
  }
})
</script>
