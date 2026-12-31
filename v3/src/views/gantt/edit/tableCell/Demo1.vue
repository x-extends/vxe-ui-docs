<template>
  <div>
    <vxe-button status="primary" @click="addEvent">新增</vxe-button>

    <vxe-gantt
      ref="ganttRef"
      v-bind="ganttOptions"
      @edit-closed="editClosedEvent">
    </vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGanttInstance, VxeGanttProps } from 'vxe-gantt'
import { VxeUploadProps } from 'vxe-pc-ui'
import { VxeColumnPropTypes } from 'vxe-table'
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

export default Vue.extend({
  data () {
    const imgListCellRender: VxeColumnPropTypes.CellRender<RowVO, VxeUploadProps> = {
      name: 'VxeUpload',
      props: {
        mode: 'image',
        multiple: true,
        showButtonText: false,
        dragSort: true,
        urlMode: true,
        progressText: '{percent}%',
        moreConfig: {
          maxCount: 1
        },
        imageConfig: {
          width: 40,
          height: 40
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
    }

    const ganttOptions: VxeGanttProps<RowVO> = {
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
      editConfig: {
        mode: 'cell',
        trigger: 'click'
      },
      editRules: {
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
      columns: [
        { field: 'title', title: '任务名称', minWidth: 160, editRender: { name: 'VxeInput' } },
        { field: 'startDate', title: '开始时间', width: 140, editRender: { name: 'VxeDatePicker' } },
        { field: 'endDate', title: '结束时间', width: 140, editRender: { name: 'VxeDatePicker' } },
        { field: 'progress', title: '进度', width: 110, editRender: { name: 'VxeNumberInput', props: { type: 'integer', min: 0, max: 100 } } },
        { field: 'responsibleBy', title: '负责人', width: 140, editRender: { name: 'VxeInput' } },
        { field: 'description', title: '备注', width: 200, editRender: { name: 'VxeInput' } },
        { field: 'imgList', title: '图片', width: 210, cellRender: imgListCellRender },
        { field: 'createBy', title: '创建人', width: 160 },
        { field: 'updateBy', title: '最后更新人', width: 180 },
        { field: 'createDate', title: '创建时间', width: 140 },
        { field: 'updateDate', title: '更新时间', width: 140 }
      ],
      data: [
        { id: 10001, title: '项目立项', startDate: '2024-03-01', endDate: '2024-03-04', progress: 96, responsibleBy: '项目经理', description: '', createBy: '产品经理', updateBy: '前端工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/bq475.gif'], fileList: [{ name: 'fj577.jpg', url: 'https://vxeui.com/resource/img/fj577.jpg', size: 6054 }] },
        { id: 10002, title: '需求确认', startDate: '2024-03-03', endDate: '2024-03-08', progress: 79, responsibleBy: '测试工程师', description: '', createBy: '测试工程师', updateBy: '测试工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/bq673.gif'], fileList: [] },
        { id: 10003, title: '方案设计', startDate: '2024-03-03', endDate: '2024-03-11', progress: 81, responsibleBy: '前端工程师', description: '不备注', createBy: '前端工程师', updateBy: '架构师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: [], fileList: [{ name: 'bq987.gif', url: 'https://vxeui.com/resource/img/bq987.gif', size: 6054 }] },
        { id: 10004, title: '方案评审', startDate: '2024-03-05', endDate: '2024-03-11', progress: 91, responsibleBy: '前端工程师', description: '', createBy: 'UI设计师', updateBy: '前端工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/fj577.jpg'], fileList: [] },
        { id: 10005, title: '界面设计', startDate: '2024-03-08', endDate: '2024-03-15', progress: 94, responsibleBy: '后端工程师', description: '备注描述', createBy: '后端工程师', updateBy: '后端工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: [], fileList: [] },
        { id: 10006, title: '前端实现', startDate: '2024-03-10', endDate: '2024-03-21', progress: 84, responsibleBy: '运维工程师', description: '任务备注备注备注', createBy: '前端工程师', updateBy: '后端工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/fj124.jpeg'], fileList: [{ name: 'fj586.pn', url: 'https://vxeui.com/resource/img/fj586.png', size: 75064 }] },
        { id: 10007, title: '后端实现', startDate: '2024-03-15', endDate: '2024-03-24', progress: 81, responsibleBy: 'UI设计师', description: '', createBy: '项目经理', updateBy: 'UI设计师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/fj581.jpeg'], fileList: [] },
        { id: 10008, title: '接口联调', startDate: '2024-03-20', endDate: '2024-03-29', progress: 83, responsibleBy: '后端工程师', description: '', createBy: '产品经理', updateBy: '测试工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/fj586.png'], fileList: [{ name: 'fj843.jpg', url: 'https://vxeui.com/resource/img/fj843.jpg', size: 10240 }] },
        { id: 10009, title: '测试用例编制', startDate: '2024-03-19', endDate: '2024-03-20', progress: 83, responsibleBy: '架构师', description: '备注信息备注信息', createBy: '前端工程师', updateBy: '产品经理', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: [], fileList: [] },
        { id: 10010, title: '功能验收', startDate: '2024-03-12', endDate: '2024-03-20', progress: 75, responsibleBy: '产品经理', description: '', createBy: '后端工程师', updateBy: '架构师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/fj843.jpg'], fileList: [] }
      ]
    }

    return {
      ganttOptions,
      imgListCellRender
    }
  },
  methods: {
    addEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
        const record = {
          name: `新任务_${new Date().getTime()}`
        }
        $gantt.insert(record)
      }
    },
    editClosedEvent () {
      const $gantt = this.$refs.ganttRef as VxeGanttInstance<RowVO>
      if ($gantt) {
      // 修改任务时间后刷新视图
        $gantt.refreshTaskView()
      }
    }
  }
})
</script>
