<template>
  <div>
    轨道背景色：<vxe-color-picker v-model="trackBgColor" :colors="colorList" show-eye-dropper clearable></vxe-color-picker>
    滑块背景色：<vxe-color-picker v-model="thumbBgColor" :colors="colorList" show-eye-dropper></vxe-color-picker>

    <vxe-gantt
      v-bind="ganttOptions"
      :style="{
        '--vxe-ui-scrollbar-track-background-color': trackBgColor,
        '--vxe-ui-scrollbar-thumb-background-color': thumbBgColor,
        '--vxe-ui-scrollbar-thumb-hover-background-color': thumbHoverBgColor,
        '--vxe-ui-scrollbar-thumb-active-background-color': thumbActiveBgColor
      }"
    ></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeGanttProps } from 'vxe-gantt'

interface RowVO {
  id: number
  title: string
  start: string
  end: string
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
    const ganttOptions: VxeGanttProps<RowVO> = {
      border: true,
      height: 400,
      taskBarConfig: {
        showProgress: true,
        showContent: true
      },
      taskViewConfig: {
        tableStyle: {
          width: 480
        }
      },
      useScrollbar: true,
      columns: [
        { type: 'seq', field: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 300 },
        { field: 'start', title: '开始时间', width: 100 },
        { field: 'end', title: '结束时间', width: 100 },
        { field: 'responsibleBy', title: '负责人', width: 140 },
        { field: 'description', title: '备注', width: 200 },
        { field: 'createBy', title: '创建人', width: 160 },
        { field: 'updateBy', title: '最后更新人', width: 180 },
        { field: 'createDate', title: '创建时间', width: 140 },
        { field: 'updateDate', title: '更新时间', width: 140 }
      ],
      data: [
        { id: 10001, title: '项目立项', start: '2024-03-01', end: '2024-03-04', progress: 96, responsibleBy: '项目经理', description: '', createBy: '产品经理', updateBy: '前端工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/bq475.gif'], fileList: [{ name: 'fj577.jpg', url: 'https://vxeui.com/resource/img/fj577.jpg', size: 6054 }] },
        { id: 10002, title: '需求确认', start: '2024-03-03', end: '2024-03-08', progress: 97, responsibleBy: '测试工程师', description: '', createBy: '测试工程师', updateBy: '测试工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/bq673.gif'], fileList: [] },
        { id: 10003, title: '方案设计', start: '2024-03-03', end: '2024-03-11', progress: 79, responsibleBy: '前端工程师', description: '不备注', createBy: '前端工程师', updateBy: '架构师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: [], fileList: [{ name: 'bq987.gif', url: 'https://vxeui.com/resource/img/bq987.gif', size: 6054 }] },
        { id: 10004, title: '方案评审', start: '2024-03-05', end: '2024-03-11', progress: 73, responsibleBy: '前端工程师', description: '', createBy: 'UI设计师', updateBy: '前端工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/fj577.jpg'], fileList: [] },
        { id: 10005, title: '界面设计', start: '2024-03-08', end: '2024-03-15', progress: 84, responsibleBy: '后端工程师', description: '备注描述', createBy: '后端工程师', updateBy: '后端工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: [], fileList: [] },
        { id: 10006, title: '前端实现', start: '2024-03-10', end: '2024-03-21', progress: 91, responsibleBy: '运维工程师', description: '任务备注备注备注', createBy: '前端工程师', updateBy: '后端工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/fj124.jpeg'], fileList: [{ name: 'fj586.pn', url: 'https://vxeui.com/resource/img/fj586.png', size: 75064 }] },
        { id: 10007, title: '后端实现', start: '2024-03-15', end: '2024-03-24', progress: 93, responsibleBy: 'UI设计师', description: '', createBy: '项目经理', updateBy: 'UI设计师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/fj581.jpeg'], fileList: [] },
        { id: 10008, title: '接口联调', start: '2024-03-20', end: '2024-03-29', progress: 98, responsibleBy: '后端工程师', description: '', createBy: '产品经理', updateBy: '测试工程师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/fj586.png'], fileList: [{ name: 'fj843.jpg', url: 'https://vxeui.com/resource/img/fj843.jpg', size: 10240 }] },
        { id: 10009, title: '测试用例编制', start: '2024-03-19', end: '2024-03-20', progress: 81, responsibleBy: '架构师', description: '备注信息备注信息', createBy: '前端工程师', updateBy: '产品经理', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: [], fileList: [] },
        { id: 10010, title: '功能验收', start: '2024-03-12', end: '2024-03-20', progress: 100, responsibleBy: '产品经理', description: '', createBy: '后端工程师', updateBy: '架构师', createDate: '2024-03-01', updateDate: '2024-03-02', imgList: ['https://vxeui.com/resource/img/fj843.jpg'], fileList: [] }
      ]
    }

    const trackBgColor = 'transparent'
    const thumbBgColor = '#00BFFF'

    const colorList = [
      '#DC143C', '#FF1493', '#FF00FF', '#9932CC', '#6A5ACD',
      '#0000FF', '#00008B', '#778899', '#1E90FF', '#00BFFF',
      '#5F9EA0', '#00FFFF', '#008080', '#7FFFAA', '#3CB371',
      '#8FBC8F', '#008000', '#7CFC00', '#556B2F', '#FFFFE0',
      '#FFFF00', '#808000', '#EEE8AA', '#FFD700', '#FFA500',
      '#FF4500', '#FA8072', '#FF0000', '#800000', '#C0C0C0'
    ]

    return {
      ganttOptions,
      trackBgColor,
      thumbBgColor,
      colorList
    }
  },
  computed: {
    thumbHoverBgColor () {
      return VxeUI.color.darken(this.thumbBgColor, 5)
    },
    thumbActiveBgColor () {
      return VxeUI.color.darken(this.thumbBgColor, 10)
    }
  }
})
</script>
