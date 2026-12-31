<template>
  <div>
    <div>
      <vxe-button @click="validEvent">校验变动数据</vxe-button>
    </div>
    <vxe-gantt ref="ganttRef" v-bind="ganttOptions">
      <template #nameEdit="slotParams">
        <vxe-input v-model="slotParams.row.title" @change="changeEditEvent(slotParams)"></vxe-input>
      </template>
      <template #responsibleByEdit="slotParams">
        <vxe-input v-model="slotParams.row.responsibleBy" clearable @change="changeEditEvent(slotParams)"></vxe-input>
      </template>
      <template #descriptionEdit="slotParams">
        <vxe-input v-model="slotParams.row.description" clearable @change="changeEditEvent(slotParams)"></vxe-input>
      </template>
      <template #progressEdit="slotParams">
        <vxe-input v-model="slotParams.row.progress" @change="changeEditEvent(slotParams)"></vxe-input>
      </template>
      <template #endDateEdit="slotParams">
        <vxe-date-picker v-model="slotParams.row.endDate" @change="changeEditEvent(slotParams)"></vxe-date-picker>
      </template>
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import { VxeGanttProps, VxeGanttInstance } from 'vxe-gantt'

interface RowVO {
  id: number
  startDate: string
  endDate: string
  progress: number
  responsibleBy: string
  description: string
  createBy: string
  updateBy: string
  createDate: string
  updateDate: string
  title: string
}

export default Vue.extend({
  data () {
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      keepSource: true,
      height: 400,
      editConfig: {
        trigger: 'click',
        mode: 'row',
        showStatus: true
      },
      editRules: {
        name: [
          { required: true, message: '必须填写' }
        ],
        responsibleBy: [
          { required: true, message: '必须填写' }
        ],
        description: [
          { required: true, message: '必须填写' }
        ],
        progress: [
          { required: true, message: '必须填写' }
        ],
        endDate: [
          { required: true, message: '必须填写' }
        ]
      },
      taskConfig: {
        titleField: 'title',
        startField: 'startDate',
        endField: 'endDate',
        progressField: 'progress'
      },
      taskBarConfig: {
        showProgress: true,
        showContent: true
      },
      taskViewConfig: {
        tableStyle: {
          width: 380
        }
      },
      columns: [
        { field: 'title', title: '任务名称', minWidth: 160, editRender: {}, slots: { edit: 'nameEdit' } },
        { field: 'responsibleBy', title: '负责人', width: 140, editRender: {}, slots: { edit: 'responsibleByEdit' } },
        { field: 'description', title: '备注', width: 200, editRender: {}, slots: { edit: 'descriptionEdit' } },
        { field: 'progress', title: '进度', width: 110, editRender: {}, slots: { edit: 'progressEdit' } },
        { field: 'endDate', title: '结束时间', width: 140, editRender: {}, slots: { edit: 'endDateEdit' } },
        { field: 'startDate', title: '开始时间', width: 140, editRender: { name: 'VxeDatePicker' } }
      ],
      data: [
        { id: 10001, title: '', startDate: '2024-03-01', endDate: '2024-03-04', progress: 90, responsibleBy: '项目经理', description: '', createBy: '产品经理', updateBy: '前端工程师', createDate: '2024-03-01', updateDate: '2024-03-02' },
        { id: 10002, title: '需求确认', startDate: '2024-03-03', endDate: '2024-03-08', progress: 77, responsibleBy: '测试工程师', description: '', createBy: '测试工程师', updateBy: '测试工程师', createDate: '2024-03-01', updateDate: '2024-03-02' },
        { id: 10003, title: '', startDate: '2024-03-03', endDate: '2024-03-11', progress: 88, responsibleBy: '前端工程师', description: '不备注', createBy: '前端工程师', updateBy: '架构师', createDate: '2024-03-01', updateDate: '2024-03-02' },
        { id: 10004, title: '方案评审', startDate: '2024-03-05', endDate: '2024-03-11', progress: 77, responsibleBy: '前端工程师', description: '', createBy: 'UI设计师', updateBy: '前端工程师', createDate: '2024-03-01', updateDate: '2024-03-02' },
        { id: 10005, title: '界面设计', startDate: '2024-03-08', endDate: '2024-03-15', progress: 73, responsibleBy: '', description: '备注描述', createBy: '后端工程师', updateBy: '后端工程师', createDate: '2024-03-01', updateDate: '2024-03-02' },
        { id: 10006, title: '前端实现', startDate: '2024-03-10', endDate: '2024-03-21', progress: 96, responsibleBy: '运维工程师', description: '任务备注备注备注', createBy: '前端工程师', updateBy: '后端工程师', createDate: '2024-03-01', updateDate: '2024-03-02' },
        { id: 10007, title: '后端实现', startDate: '2024-03-15', endDate: '2024-03-24', progress: 99, responsibleBy: 'UI设计师', description: '', createBy: '项目经理', updateBy: 'UI设计师', createDate: '2024-03-01', updateDate: '2024-03-02' },
        { id: 10008, title: '接口联调', startDate: '2024-03-20', endDate: '2024-03-29', progress: 99, responsibleBy: '后端工程师', description: '', createBy: '产品经理', updateBy: '测试工程师', createDate: '2024-03-01', updateDate: '2024-03-02' },
        { id: 10009, title: '测试用例编制', startDate: '2024-03-19', endDate: '2024-03-20', progress: 73, responsibleBy: '架构师', description: '备注信息备注信息', createBy: '前端工程师', updateBy: '产品经理', createDate: '2024-03-01', updateDate: '2024-03-02' },
        { id: 10010, title: '功能验收', startDate: '2024-03-12', endDate: '2024-03-20', progress: 74, responsibleBy: '产品经理', description: '', createBy: '后端工程师', updateBy: '架构师', createDate: '2024-03-01', updateDate: '2024-03-02' }
      ]
    }

    return {
      ganttOptions
    }
  },
  methods: {
    changeEditEvent (slotParams: any) {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        $gantt.updateStatus(slotParams)
      }
    },
    async validEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        const errMap = await $gantt.validate()
        if (errMap) {
          VxeUI.modal.message({ status: 'error', content: '校验不通过！' })
        } else {
          VxeUI.modal.message({ status: 'success', content: '校验成功！' })
        }
      }
    }
  }
})
</script>
