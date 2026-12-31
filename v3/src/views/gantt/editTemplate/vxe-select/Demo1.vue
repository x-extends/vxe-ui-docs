<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #edit_name="{ row }">
        <vxe-input v-model="row.title"></vxe-input>
      </template>
      <template #default_name="{ row }">
        <span>{{ row.title }}</span>
      </template>

      <template #edit_participantList="{ row }">
        <vxe-select v-model="row.participantList" :options="participantOptions" multiple></vxe-select>
      </template>
      <template #default_participantList="{ row }">
        <span>{{ formatParticipantLabel(row.participantList) }}</span>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeSelectPropTypes } from 'vxe-pc-ui'
import type { VxeGanttProps } from 'vxe-gantt'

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
        mode: 'row'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 200, editRender: { autoFocus: 'input' }, slots: { edit: 'edit_name', default: 'default_name' } },
        { field: 'participantList', title: '下拉框多选', width: 200, editRender: {}, slots: { edit: 'edit_participantList', default: 'default_participantList' } }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', participantList: [], type: '', typeList: [], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', participantList: ['前端', '测试'], type: '2-1', typeList: ['1-2', '2-1'], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', participantList: [], type: '', typeList: [], start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    const participantOptions: VxeSelectPropTypes.Options = []

    return {
      ganttOptions,
      participantOptions
    }
  },
  created () {
    // 模拟后端接口
    setTimeout(() => {
      this.participantOptions = [
        { label: '前端', value: '前端' },
        { label: '测试', value: '测试' }
      ]
    }, 300)
  },
  methods: {
    formatParticipantLabel (participantList: string[]) {
      if (participantList) {
        return participantList.map(participant => {
          const item = this.participantOptions.find(item => item.value === participant)
          return item ? item.label : participant
        }).join(',')
      }
      return ''
    }
  }
})
</script>
