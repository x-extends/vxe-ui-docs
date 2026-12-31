<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeColumnPropTypes } from 'vxe-table'
import type { VxeUploadProps, VxeUploadPropTypes } from 'vxe-pc-ui'
import axios from 'axios'

interface RowVO {
  id: number
  fileList1: VxeUploadPropTypes.ModelValue
  fileList2: VxeUploadPropTypes.ModelValue
  fileList3: VxeUploadPropTypes.ModelValue
  fileList4: VxeUploadPropTypes.ModelValue
  imgList1: VxeUploadPropTypes.ModelValue
  imgList2: VxeUploadPropTypes.ModelValue
  imgList3: VxeUploadPropTypes.ModelValue
  imgList4: VxeUploadPropTypes.ModelValue
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const imgList1CellRender: VxeColumnPropTypes.CellRender<RowVO, VxeUploadProps> = {
      name: 'VxeUpload',
      props: {
        mode: 'image',
        readonly: true,
        progressText: '{percent}%',
        moreConfig: {
          maxCount: 1
        },
        imageConfig: {
          width: 32,
          height: 32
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

    const imgList2CellRender: VxeColumnPropTypes.CellRender<RowVO, VxeUploadProps> = {
      name: 'VxeUpload',
      props: {
        mode: 'image',
        multiple: true,
        showButtonText: false,
        dragSort: true,
        progressText: '{percent}%',
        moreConfig: {
          maxCount: 1
        },
        imageConfig: {
          width: 32,
          height: 32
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

    const imgList3CellRender: VxeColumnPropTypes.CellRender<RowVO, VxeUploadProps> = {
      name: 'VxeUpload',
      props: {
        mode: 'image',
        readonly: true,
        moreConfig: {
          maxCount: 0,
          layout: 'horizontal'
        }
      }
    }

    const imgList4CellRender: VxeColumnPropTypes.CellRender<RowVO, VxeUploadProps> = {
      name: 'VxeUpload',
      props: {
        mode: 'image',
        multiple: true,
        showButtonText: false,
        dragSort: true,
        progressText: '{percent}%',
        moreConfig: {
          maxCount: 0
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
      columns: [
        { type: 'seq', width: 70 },
        { field: 'title', title: '任务名称', minWidth: 180 },
        { field: 'fileList3', title: '精简列表', width: 100, cellRender: imgList3CellRender },
        { field: 'imgList1', title: '图片列表', width: 160, padding: { top: false, bottom: false }, cellRender: imgList1CellRender },
        { field: 'fileList4', title: '精简上传', width: 160, padding: { top: false, bottom: false }, cellRender: imgList4CellRender },
        { field: 'imgList2', title: '上传图片', width: 210, padding: { top: false, bottom: false }, cellRender: imgList2CellRender }
      ],
      data: [
        {
          id: 10001,
          name: '项目经理',
          start: '2024-03-01',
          end: '2024-03-05',
          progress: 50,
          imgList1: [],
          imgList2: [],
          imgList3: [],
          imgList4: [],
          fileList1: [
            { title: 'fj562.png', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj562.png' }
          ],
          fileList2: [
            { title: 'fj562.png', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj562.png' }
          ],
          fileList3: [
            { title: 'fj562.png', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj562.png' }
          ],
          fileList4: [
            { title: 'fj562.png', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj562.png' }
          ]
        },
        {
          id: 10002,
          name: '前端工程师',
          start: '2024-03-01',
          end: '2024-03-05',
          progress: 50,
          imgList1: [
            { title: 'fj562.png', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj562.png' },
            { title: 'fj573.jpeg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj573.jpeg' }
          ],
          imgList2: [
            { title: 'fj562.png', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj562.png' },
            { title: 'fj573.jpeg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj573.jpeg' }
          ],
          imgList3: [
            { title: 'fj562.png', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj562.png' },
            { title: 'fj573.jpeg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj573.jpeg' }
          ],
          imgList4: [
            { title: 'fj562.png', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj562.png' },
            { title: 'fj573.jpeg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj573.jpeg' }
          ],
          fileList1: [],
          fileList2: [],
          fileList3: [],
          fileList4: []
        },
        {
          id: 10003,
          name: '后端工程师',
          start: '2024-03-01',
          end: '2024-03-05',
          progress: 50,
          imgList1: [
            { title: 'fj577.jpg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj577.jpg' }
          ],
          imgList2: [
            { title: 'fj577.jpg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj577.jpg' }
          ],
          imgList3: [
            { title: 'fj577.jpg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj577.jpg' }
          ],
          imgList4: [
            { title: 'fj577.jpg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj577.jpg' }
          ],
          fileList1: [
            { title: 'fj562.png', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj562.png' },
            { title: 'fj573.jpeg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj573.jpeg' },
            { title: 'fj187.jpg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj187.jpg' }
          ],
          fileList2: [
            { title: 'fj562.png', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj562.png' },
            { title: 'fj573.jpeg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj573.jpeg' },
            { title: 'fj187.jpg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj187.jpg' }
          ],
          fileList3: [
            { title: 'fj562.png', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj562.png' },
            { title: 'fj573.jpeg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj573.jpeg' },
            { title: 'fj187.jpg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj187.jpg' }
          ],
          fileList4: [
            { title: 'fj562.png', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj562.png' },
            { title: 'fj573.jpeg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj573.jpeg' },
            { title: 'fj187.jpg', start: '2024-03-01', end: '2024-03-05', progress: 50, url: 'https://vxeui.com/resource/img/fj187.jpg' }
          ]
        }
      ]
    }

    return {
      ganttOptions,
      imgList1CellRender,
      imgList2CellRender,
      imgList3CellRender,
      imgList4CellRender
    }
  }
})
</script>
