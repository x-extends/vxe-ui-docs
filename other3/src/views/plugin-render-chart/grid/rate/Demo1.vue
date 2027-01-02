<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  num41: number
  num42: number
}

export default Vue.extend({
  data () {
    const num41CellRender: VxeColumnPropTypes.CellRender = {
      name: 'rate'
    }

    const num42CellRender: VxeColumnPropTypes.CellRender = {
      name: 'rate',
      props: {
        colors: ['#91C7AE', '#D48265']
      }
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      height: 500,
      columnConfig: {
        resizable: true
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '商品名称' },
        { field: 'num41', title: '评分', width: 180, cellRender: num41CellRender },
        { field: 'num42', title: '评分 - 自定义颜色', width: 180, cellRender: num42CellRender }
      ],
      data: [
        { id: 101, name: '无线蓝牙耳机', num41: 1, num42: 4 },
        { id: 102, name: '机械键盘', num41: 3, num42: 0 },
        { id: 103, name: '4K 显示器', num41: 1, num42: 1 },
        { id: 104, name: '智能手表', num41: 3, num42: 4 },
        { id: 105, name: '便携音箱', num41: 1, num42: 3 },
        { id: 106, name: '移动电源', num41: 3, num42: 3 },
        { id: 107, name: '车载支架', num41: 2, num42: 1 },
        { id: 108, name: '智能台灯', num41: 0, num42: 4 },
        { id: 109, name: '空气净化器', num41: 1, num42: 2 },
        { id: 1010, name: '扫地机器人', num41: 4, num42: 2 }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
