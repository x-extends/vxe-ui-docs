<template>
  <div>
    <vxe-gantt v-bind="ganttOptions">
      <template #name_default="{ row }">
        <vxe-input v-model="row.title"></vxe-input>
      </template>
      <template #nickname_default="{ row }">
        <vxe-input v-model="row.description"></vxe-input>
      </template>
      <template #role_default="{ row }">
        <vxe-input v-model="row.responsibleBy"></vxe-input>
      </template>
      <template #age_default="{ row }">
        <vxe-number-input v-model="row.progress"></vxe-number-input>
      </template>
      <template #sex_default="{ row }">
        <vxe-select v-model="row.participantList" multiple></vxe-select>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps, VxeWithRequired } from 'vxe-gantt'

interface RowVO {
  id: number
  responsibleBy: string
  description: string
  participantList: string[]
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeWithRequired<VxeGanttProps<RowVO>, 'data'> = {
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
      height: 500,
      loading: false,
      virtualYConfig: { enabled: true },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 200, slots: { default: 'name_default' } },
        { field: 'description', title: '备注', width: 300, slots: { default: 'nickname_default' } },
        { field: 'responsibleBy', title: '负责人', width: 300, slots: { default: 'role_default' } },
        { field: 'progress', title: '进度', width: 140, slots: { default: 'age_default' } },
        { field: 'participantList', title: '参与人', width: 200, slots: { default: 'sex_default' } }
      ],
      data: []
    }

    return {
      ganttOptions
    }
  },
  mounted () {
    this.loadList()
  },
  methods: {
    loadList () {
      this.ganttOptions.loading = true
      setTimeout(() => {
        const list: RowVO[] = []
        for (let i = 0; i < 1000; i++) {
          list.push(
            { id: 10000 + i, title: '测试工程师' + i, description: '任务备注' + i, responsibleBy: i % 3 ? '测试工程师' : '开发工程师', participantList: i % 2 ? ['前端', '测试'] : [], start: '2024-03-01', end: '2024-03-05', progress: 50 }
          )
        }
        this.ganttOptions.data = list
        this.ganttOptions.loading = false
      }, 200)
    }
  }
})
</script>
