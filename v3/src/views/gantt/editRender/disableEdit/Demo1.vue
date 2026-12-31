<template>
  <div>
    <vxe-gantt
      v-bind="ganttOptions"
      @edit-activated="editActivatedEvent">
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const titleEditRender = {
      name: 'VxeInput',
      props: {
        disabled: false
      }
    }

    const responsibleEditRender = {
      name: 'VxeInput',
      props: {
        disabled: false
      }
    }

    const progressEditRender = {
      name: 'VxeNumberInput',
      props: {
        type: 'integer',
        disabled: false
      }
    }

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
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'cell'
      },
      columns: [
        { type: 'seq', width: 50 },
        { field: 'title', title: '任务名称', editRender: titleEditRender }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: 'x1111', responsibleBy: '产品经理', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10004, title: '方案评审', responsibleBy: '设计师', start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10005, title: '方案设计', responsibleBy: '开发工程师', start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions,
      titleEditRender,
      responsibleEditRender,
      progressEditRender
    }
  },
  methods: {
    editActivatedEvent ({ row }) {
      // name 为 'x' 开头的列禁止编辑
      this.titleEditRender.props.disabled = (row.title || '').indexOf('需求') === 0
      // age 小于 27 的列禁止编辑
      this.progressEditRender.props.disabled = row.progress < 27
      // sex 值编辑为 1 的列禁止编辑
      this.responsibleEditRender.props.disabled = row.responsibleBy === '测试工程师'
    }
  }
})
</script>
