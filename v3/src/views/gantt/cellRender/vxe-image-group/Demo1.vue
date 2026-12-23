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
  name: string
  role: string
  imgList: string[]
  start: string
  end: string
  progress: number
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
        titleField: 'name'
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
        { field: 'name', title: '姓名', minWidth: 200 },
        { field: 'imgList', title: '图片组', width: 300, cellRender: imgListCellRender }
      ],
      data: [
        {
          id: 10001,
          name: '张三1',
          start: '2024-03-01',
          end: '2024-03-05',
          progress: 50,
          role: '开发工程师',
          imgList: [
            'https://vxeui.com/resource/img/fj581.jpeg'
          ]
        },
        {
          id: 10002,
          name: '李四2',
          start: '2024-03-01',
          end: '2024-03-05',
          progress: 50,
          role: '测试工程师',
          imgList: [
            'https://vxeui.com/resource/img/fj577.jpg',
            'https://vxeui.com/resource/img/fj581.jpeg',
            'https://vxeui.com/resource/img/fj573.jpeg',
            'https://vxeui.com/resource/img/fj562.png'
          ]
        },
        {
          id: 10003,
          name: '王五3',
          start: '2024-03-01',
          end: '2024-03-05',
          progress: 50,
          role: '产品经理',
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
