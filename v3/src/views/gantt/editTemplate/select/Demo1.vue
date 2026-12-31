<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #edit_name="{ row }">
        <input v-model="row.title" style="width: 100%">
      </template>
      <template #default_name="{ row }">
        <span>{{ row.title }}</span>
      </template>

      <template #edit_type="{ row }">
        <select v-model="row.type" style="width: 100%">
          <optgroup v-for="item in typeOptions" :key="item.value" :label="item.label">
            <option v-for="child in item.options" :key="child.value" :value="child.value">{{ child.label }}</option>
          </optgroup>
        </select>
      </template>
      <template #default_type="{ row }">
        <span>{{ formatTypeLabel([row.type]) }}</span>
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
    const typeOptions = [
      {
        label: '',
        value: '0',
        options: [
          { label: '', value: '' }
        ]
      },
      {
        label: '开发类',
        value: '1',
        options: [
          { label: '前端开发', value: '1-1' },
          { label: '后端开发', value: '1-2' }
        ]
      },
      {
        label: '测试类',
        value: '2',
        options: [
          { label: '功能测试', value: '2-1' },
          { label: '性能测试', value: '2-2' }
        ]
      }
    ]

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
        { field: 'type', title: '任务类型', width: 200, editRender: {}, slots: { edit: 'edit_type', default: 'default_type' } }
      ],
      data: [
        { id: 10001, title: '项目立项', responsibleBy: '开发工程师', participantList: [], type: '', typeList: [], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10002, title: '需求确认', responsibleBy: '测试工程师', participantList: ['前端', '测试'], type: '2-1', typeList: ['1-2', '2-1'], start: '2024-03-01', end: '2024-03-05', progress: 50 },
        { id: 10003, title: '方案评审', responsibleBy: '产品经理', participantList: [], type: '', typeList: [], start: '2024-03-01', end: '2024-03-05', progress: 50 }
      ]
    }

    return {
      ganttOptions,
      typeOptions
    }
  },
  methods: {
    formatTypeLabel (typeList: string[]) {
      if (typeList) {
        return typeList.map(type => {
          for (let i = 0; i < this.typeOptions.length; i++) {
            const group = this.typeOptions[i]
            if (group.options) {
              for (let j = 0; j < group.options.length; j++) {
                const item = group.options[j]
                if (item.value === type) {
                  return item.label
                }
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
