<template>
  <div>
    <vxe-table
      border
      show-overflow
      height="500"
      :column-config="{resizable: true}"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="商品名称"></vxe-column>
      <vxe-column field="num41" title="进度条100" width="180" :cell-render="num41CellRender"></vxe-column>
      <vxe-column field="num42" title="进度条10" width="180" :cell-render="num42CellRender"></vxe-column>
      <vxe-column field="num43" title="进度条多颜色" width="180" :cell-render="num43CellRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  num41: number
  num42: number
  num43: number
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 101, name: '无线蓝牙耳机', num41: 60, num42: 8, num43: 80 },
      { id: 102, name: '机械键盘', num41: 30, num42: 5, num43: 50 },
      { id: 103, name: '4K 显示器', num41: 71, num42: 9, num43: 60 },
      { id: 104, name: '智能手表', num41: 97, num42: 4, num43: 100 },
      { id: 105, name: '便携音箱', num41: 100, num42: 4, num43: 70 },
      { id: 106, name: '移动电源', num41: 85, num42: 9, num43: 55 },
      { id: 107, name: '车载支架', num41: 50, num42: 10, num43: 60 },
      { id: 108, name: '智能台灯', num41: 73, num42: 4, num43: 100 },
      { id: 109, name: '空气净化器', num41: 43, num42: 7, num43: 40 },
      { id: 1010, name: '扫地机器人', num41: 66, num42: 6, num43: 88 }
    ]

    const num41CellRender: VxeColumnPropTypes.CellRender = {
      name: 'progress'
    }

    const num42CellRender: VxeColumnPropTypes.CellRender = {
      name: 'progress',
      props: {
        max: 10,
        height: 30,
        completedBgColor: '#D48265',
        label: {
          formatter: '{{value}}个'
        }
      }
    }

    const num43CellRender: VxeColumnPropTypes.CellRender = {
      name: 'progress',
      props: {
        completedBgColor ({ row }) {
          if (row.num43 > 80) {
            return '#8de0ba'
          }
          if (row.num43 > 60) {
            return '#e0c43c'
          }
          return '#f18582'
        }
      }
    }

    return {
      tableData,
      num41CellRender,
      num42CellRender,
      num43CellRender
    }
  }
})
</script>
