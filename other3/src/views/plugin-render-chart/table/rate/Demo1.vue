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
      <vxe-column field="num41" title="评分" width="180" :cell-render="num41CellRender"></vxe-column>
      <vxe-column field="num42" title="评分 - 自定义颜色" width="180" :cell-render="num42CellRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  num41: number
  num42: number
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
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

    const num41CellRender: VxeColumnPropTypes.CellRender = {
      name: 'rate'
    }

    const num42CellRender: VxeColumnPropTypes.CellRender = {
      name: 'rate',
      props: {
        colors: ['#91C7AE', '#D48265']
      }
    }

    return {
      tableData,
      num41CellRender,
      num42CellRender
    }
  }
})
</script>
