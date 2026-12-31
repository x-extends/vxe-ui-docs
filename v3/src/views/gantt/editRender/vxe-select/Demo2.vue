<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeSelectProps } from 'vxe-pc-ui'

interface RowVO {
  id: number
  responsibleBy: string
  participantList: string[]
  type: string
  typeList: string[]
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const typeEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeSelectProps> = {
      name: 'VxeSelect',
      optionGroups: [
        {
          label: '分类1',
          value: '1',
          options: [
            { label: '跑步', value: '1-1' },
            { label: '游泳', value: '1-2' }
          ]
        },
        {
          label: '分类2',
          value: '2',
          options: [
            { label: '爬山', value: '2-1' },
            { label: '徒步', value: '2-2' }
          ]
        }
      ]
    }

    const typeListEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeSelectProps> = {
      name: 'VxeSelect',
      props: {
        multiple: true
      },
      optionGroups: [
        {
          label: '分类1',
          value: '1',
          options: [
            { label: '跑步', value: '1-1' },
            { label: '游泳', value: '1-2' }
          ]
        },
        {
          label: '分类2',
          value: '2',
          options: [
            { label: '爬山', value: '2-1' },
            { label: '徒步', value: '2-2' }
          ]
        }
      ]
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
      height: 300,
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'row'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 200, editRender: { name: 'VxeInput' } },
        { field: 'type', title: '下拉分组单选', width: 200, editRender: typeEditRender },
        { field: 'typeList', title: '下拉分组多选', width: 200, editRender: typeListEditRender }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', participantList: [], type: '', typeList: [], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', participantList: ['前端', '测试'], type: '2-1', typeList: ['1-2', '2-1'], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', participantList: [], type: '', typeList: [], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10004, title: '方案设计', responsibleBy: '开发工程师', participantList: [], type: '', typeList: [], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10005, title: '界面设计', responsibleBy: '测试工程师', participantList: ['前端'], type: '2-1', typeList: ['1-2', '2-1'], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10006, title: '前端实现', responsibleBy: '开发工程师', participantList: ['前端'], type: '2-1', typeList: ['1-2', '2-1'], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10007, title: '后端实现', responsibleBy: '产品经理', participantList: ['前端', '测试'], type: '', typeList: [], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10008, title: '接口联调', responsibleBy: '开发工程师', participantList: [], type: '', typeList: ['1-2', '2-1'], start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions,
      typeEditRender,
      typeListEditRender
    }
  }
})
</script>
