<template>
  <div>
    <vxe-gantt ref="ganttRef" v-bind="ganttOptions" v-on="ganttEvents"></vxe-gantt>

    <vxe-modal
      v-model="showEditPopup"
      resize
      destroy-on-close
      show-footer
      show-confirm-button
      show-cancel-button
      title="编辑任务"
      width="680"
      height="620"
      :confirm-closable="false"
      @confirm="confirmEvent"
    >
      <vxe-form ref="formRef" v-bind="formOptions"></vxe-form>
    </vxe-modal>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeGanttProps, VxeGanttInstance, VxeGanttListeners } from 'vxe-gantt'
import { VxeUI, VxeFormProps, VxeFormInstance, VxeFormItemPropTypes, VxeUploadProps } from 'vxe-pc-ui'
import { VxeColumnPropTypes } from 'vxe-table'
import XEUtils from 'xe-utils'
import axios from 'axios'

interface RowVO {
  id: number
  title: string
  startDate: string
  endDate: string
  progress: number
  responsibleBy: string
  description: string
  imgList: string[]
  fileList: {
    name: string
    size: number
    url: string
  }[]
  createBy: string
  updateBy: string
  createDate: string
  updateDate: string
}

const showEditPopup = ref(false)
const selectRow = ref<RowVO | null>(null)

const ganttRef = ref<VxeGanttInstance<RowVO>>()
const formRef = ref<VxeFormInstance<RowVO>>()

const imgListCellRender: VxeColumnPropTypes.CellRender = reactive({
  name: 'VxeImage',
  props: {
    width: 36,
    height: 36
  }
})

const ganttOptions = reactive<VxeGanttProps<RowVO>>({
  border: true,
  taskConfig: {
    titleField: 'title',
    startField: 'startDate',
    endField: 'endDate',
    progressField: 'progress'
  },
  taskBarConfig: {
    showProgress: true,
    showContent: true,
    barStyle: {
      bgColor: '#f56565',
      completedBgColor: '#65c16f'
    }
  },
  taskViewConfig: {
    tableStyle: {
      width: 380
    }
  },
  columns: [
    { field: 'title', title: '任务名称', minWidth: 160 },
    { field: 'startDate', title: '开始时间', width: 100 },
    { field: 'endDate', title: '结束时间', width: 100 },
    { field: 'progress', title: '进度', width: 60 },
    { field: 'responsibleBy', title: '负责人', width: 140 },
    { field: 'description', title: '备注', width: 200 },
    { field: 'createBy', title: '创建人', width: 160 },
    { field: 'imgList', title: '图片', width: 160, cellRender: imgListCellRender },
    { field: 'updateBy', title: '最后更新人', width: 180 },
    { field: 'createDate', title: '创建时间', width: 140 },
    { field: 'updateDate', title: '更新时间', width: 140 }
  ],
  data: [
    { id: 10001, title: '项目立项', startDate: '2024-03-01', endDate: '2024-03-04', progress: 79, responsibleBy: '项目经理', description: '', createBy: '产品经理', updateBy: '前端工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/bq475.gif'], fileList: [{ name: 'fj577.jpg', url: 'https://vxeui.com/resource/img/fj577.jpg', size: 6054 }] },
    { id: 10002, title: '需求确认', startDate: '2024-03-03', endDate: '2024-03-08', progress: 79, responsibleBy: '测试工程师', description: '', createBy: '测试工程师', updateBy: '测试工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/bq673.gif'], fileList: [] },
    { id: 10003, title: '方案设计', startDate: '2024-03-03', endDate: '2024-03-11', progress: 87, responsibleBy: '前端工程师', description: '不备注', createBy: '前端工程师', updateBy: '架构师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: [], fileList: [{ name: 'bq987.gif', url: 'https://vxeui.com/resource/img/bq987.gif', size: 6054 }] },
    { id: 10004, title: '方案评审', startDate: '2024-03-05', endDate: '2024-03-11', progress: 80, responsibleBy: '前端工程师', description: '', createBy: 'UI设计师', updateBy: '前端工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/fj577.jpg'], fileList: [] },
    { id: 10005, title: '界面设计', startDate: '2024-03-08', endDate: '2024-03-15', progress: 99, responsibleBy: '后端工程师', description: '备注描述', createBy: '后端工程师', updateBy: '后端工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: [], fileList: [] },
    { id: 10006, title: '前端实现', startDate: '2024-03-10', endDate: '2024-03-21', progress: 98, responsibleBy: '运维工程师', description: '任务备注备注备注', createBy: '前端工程师', updateBy: '后端工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/fj124.jpeg'], fileList: [{ name: 'fj586.pn', url: 'https://vxeui.com/resource/img/fj586.png', size: 75064 }] },
    { id: 10007, title: '后端实现', startDate: '2024-03-15', endDate: '2024-03-24', progress: 83, responsibleBy: 'UI设计师', description: '', createBy: '项目经理', updateBy: 'UI设计师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/fj581.jpeg'], fileList: [] },
    { id: 10008, title: '接口联调', startDate: '2024-03-20', endDate: '2024-03-29', progress: 81, responsibleBy: '后端工程师', description: '', createBy: '产品经理', updateBy: '测试工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/fj586.png'], fileList: [{ name: 'fj843.jpg', url: 'https://vxeui.com/resource/img/fj843.jpg', size: 10240 }] },
    { id: 10009, title: '测试用例编制', startDate: '2024-03-19', endDate: '2024-03-20', progress: 96, responsibleBy: '架构师', description: '备注信息备注信息', createBy: '前端工程师', updateBy: '产品经理', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: [], fileList: [] },
    { id: 10010, title: '功能验收', startDate: '2024-03-12', endDate: '2024-03-20', progress: 96, responsibleBy: '产品经理', description: '', createBy: '后端工程师', updateBy: '架构师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/fj843.jpg'], fileList: [] }
  ]
})

const imgListItemRender = reactive<VxeFormItemPropTypes.ItemRender<RowVO, VxeUploadProps>>({
  name: 'VxeUpload',
  props: {
    mode: 'image',
    multiple: true,
    urlMode: true,
    moreConfig: {
      maxCount: 2
    },
    uploadMethod ({ file }) {
      const formData = new FormData()
      formData.append('file', file)
      return axios.post('/publicapi/api/pub/upload/single', formData).then((res) => {
        // return { url: ''}
        return {
          ...res.data
        }
      })
    }
  }
})

const fileListItemRender = reactive<VxeFormItemPropTypes.ItemRender<RowVO, VxeUploadProps>>({
  name: 'VxeUpload',
  props: {
    multiple: true,
    moreConfig: {
      maxCount: 2
    },
    uploadMethod ({ file }) {
      const formData = new FormData()
      formData.append('file', file)
      return axios.post('/publicapi/api/pub/upload/single', formData).then((res) => {
        // return { url: ''}
        return {
          ...res.data
        }
      })
    }
  }
})

const formOptions = reactive<VxeFormProps>({
  titleWidth: 'auto',
  titleAlign: 'right',
  titleColon: true,
  data: {
    name: '',
    startDate: '',
    endDate: '',
    progress: 89,
    responsibleBy: '',
    description: '',
    imgList: [],
    fileList: []
  },
  rules: {
    name: [
      { required: true, message: '任务名称必填' }
    ],
    startDate: [
      { required: true, message: '开始时间必填' }
    ],
    endDate: [
      { required: true, message: '结束时间必填' }
    ],
    progress: [
      { required: true, message: '进度必填' }
    ],
    responsibleBy: [
      { required: true, message: '进度必填' }
    ]
  },
  items: [
    { field: 'title', title: '任务名称', span: 24, itemRender: { name: 'VxeInput' } },
    { field: 'startDate', title: '开始时间', span: 12, itemRender: { name: 'VxeDatePicker' } },
    { field: 'endDate', title: '结束时间', span: 12, itemRender: { name: 'VxeDatePicker' } },
    { field: 'progress', title: '进度', span: 12, itemRender: { name: 'VxeNumberInput', props: { type: 'integer', min: 0, max: 100 } } },
    { field: 'responsibleBy', title: '负责人', span: 12, itemRender: { name: 'VxeInput' } },
    { field: 'description', title: '备注', span: 24, itemRender: { name: 'VxeInput' } },
    { field: 'imgList', title: '图片', span: 24, itemRender: imgListItemRender },
    { field: 'fileList', title: '附件', span: 24, itemRender: fileListItemRender }
  ]
})

const ganttEvents: VxeGanttListeners<RowVO> = {
  taskBarClick ({ row }) {
    XEUtils.destructuring(formOptions.data, row)
    selectRow.value = row
    showEditPopup.value = true
  }
}

const confirmEvent = async () => {
  const $form = formRef.value
  if ($form) {
    const errMap = await $form.validate()
    if (!errMap) {
      const $gantt = ganttRef.value
      const row = selectRow.value
      if (row) {
        row.title = formOptions.data.name
        row.startDate = formOptions.data.startDate
        row.endDate = formOptions.data.endDate
        row.progress = formOptions.data.progress
      }
      showEditPopup.value = false
      VxeUI.modal.message({ content: '保存成功', status: 'success' })
      if ($gantt) {
      // 修改任务时间后刷新视图
        $gantt.refreshTaskView()
      }
    }
  }
}
</script>
