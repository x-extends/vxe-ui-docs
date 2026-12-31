<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #edit_name="{ row }">
        <vxe-input v-model="row.title"></vxe-input>
      </template>
      <template #default_name="{ row }">
        <span>{{ row.title }}</span>
      </template>

      <template #edit_type="{ row }">
        <vxe-select v-model="row.type" :optionGroups="typeOptions"></vxe-select>
      </template>
      <template #default_type="{ row }">
        <span>{{ formatTypeLabel([row.type]) }}</span>
      </template>

      <template #edit_typeList="{ row }">
        <vxe-select v-model="row.typeList" :optionGroups="typeOptions" multiple></vxe-select>
      </template>
      <template #default_typeList="{ row }">
        <span>{{ formatTypeLabel(row.typeList) }}</span>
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
        { field: 'title', title: '任务名称', minWidth: 200, editRender: {}, slots: { edit: 'edit_name', default: 'default_name' } },
        { field: 'type', title: '下拉框分组', width: 200, editRender: {}, slots: { edit: 'edit_type', default: 'default_type' } },
        { field: 'typeList', title: '下拉框分组多选', width: 200, editRender: {}, slots: { edit: 'edit_typeList', default: 'default_typeList' } }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', participantList: [], type: '', typeList: [], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', participantList: ['前端', '测试'], type: '2-1', typeList: ['1-2', '2-1'], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', participantList: [], type: '', typeList: [], start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    const typeOptions = [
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

    return {
      ganttOptions,
      typeOptions
    }
  },
  methods: {
    formatTypeLabel  (typeList: string[]) {
      if (typeList) {
        return typeList.map(type => {
          for (let i = 0; i < this.typeOptions.length; i++) {
            const group = this.typeOptions[i]
            for (let j = 0; j < group.options.length; j++) {
              const item = group.options[j]
              if (item.value === type) {
                return item.label
              }
            }
          }
          return type
        }).join(',')
      }
      return ''
    }
  }
})
</script>
