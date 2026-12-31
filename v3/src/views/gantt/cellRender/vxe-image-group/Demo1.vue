<template>
  <div>
    <vxe-gantt v-bind="ganttOptions"></vxe-gantt>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGanttProps } from 'vxe-gantt'
import type { VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  responsibleBy: string
  imgList: string[]
  start: string
  end: string
  progress: number
  title: string
}

export default Vue.extend({
  data () {
    const imgListCellRender: VxeColumnPropTypes.CellRender = {
      name: 'VxeImageGroup',
      props: {
        imageStyle: {
          width: 36,
          height: 36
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
        { field: 'title', title: '任务名称', minWidth: 200 },
        { field: 'imgList', title: '图片组', width: 300, cellRender: imgListCellRender }
      ],
      data: [
        {
          id: 10001,
          title: '项目立项',
          start: '2024-03-01',
          end: '2024-03-05',
          progress: 50,
          responsibleBy: '开发工程师',
          imgList: [
            'https://vxeui.com/resource/img/fj581.jpeg'
          ]
        },
        {
          id: 10002,
          title: '需求确认',
          start: '2024-03-01',
          end: '2024-03-05',
          progress: 50,
          responsibleBy: '测试工程师',
          imgList: [
            'https://vxeui.com/resource/img/fj577.jpg',
            'https://vxeui.com/resource/img/fj581.jpeg',
            'https://vxeui.com/resource/img/fj573.jpeg',
            'https://vxeui.com/resource/img/fj562.png'
          ]
        },
        {
          id: 10003,
          title: '方案设计',
          start: '2024-03-01',
          end: '2024-03-05',
          progress: 50,
          responsibleBy: '产品经理',
          imgList: [
            'https://vxeui.com/resource/img/fj577.jpg',
            'https://vxeui.com/resource/img/fj573.jpeg'
          ]
        }
      ]
    }

    return {
      ganttOptions,
      imgListCellRender
    }
  }
})
</script>
