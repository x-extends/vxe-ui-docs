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
      <vxe-column field="num10" title="柱状图" width="200" :cell-render="num10CellRender"></vxe-column>
      <vxe-column field="num11" title="柱状图 - 显示值" width="200" :cell-render="num11CellRender"></vxe-column>
      <vxe-column field="num12" title="柱状图 - 最大值" width="200" :cell-render="num12CellRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  num10: number[]
  num11: number[]
  num12: number[]
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 101, name: '无线蓝牙耳机', num10: [60], num11: [60, 111], num12: [60, 134, 76] },
      { id: 102, name: '机械键盘', num10: [85], num11: [33, 25], num12: [42, 73, 22] },
      { id: 103, name: '4K 显示器', num10: [45], num11: [60, 104], num12: [6, 64, 44] },
      { id: 104, name: '智能手表', num10: [88], num11: [76, 99], num12: [41, 81, 77] },
      { id: 105, name: '便携音箱', num10: [72], num11: [27, 157], num12: [48, 101, 76] },
      { id: 106, name: '移动电源', num10: [50], num11: [8, 111], num12: [60, 5, 19] },
      { id: 107, name: '车载支架', num10: [16], num11: [60, 6], num12: [9, 57, 34] },
      { id: 108, name: '智能台灯', num10: [24], num11: [23, 68], num12: [35, 111, 80] },
      { id: 109, name: '空气净化器', num10: [100], num11: [14, 66], num12: [27, 34, 98] },
      { id: 1010, name: '扫地机器人', num10: [98], num11: [44, 98], num12: [29, 107, 127] }
    ]

    const num10CellRender: VxeColumnPropTypes.CellRender = {
      name: 'bar',
      props: {
        bar: {
          max: 100
        },
        label: {
          formatter: '{value}%'
        }
      }
    }

    const num11CellRender: VxeColumnPropTypes.CellRender = {
      name: 'bar',
      props: {
        label: {
          formatter: '{value}'
        }
      }
    }

    const num12CellRender: VxeColumnPropTypes.CellRender = {
      name: 'bar',
      props: {
        bar: {
          max: 140
        },
        colors: ['#FFDB5C', '#91C7AE', '#D48265'],
        labels: ['直营门店', '电商平台', '分销渠道'],
        tooltip: {
          formatter: '{label}：{value}%'
        },
        label: {
          formatter: '{value}%'
        }
      }
    }

    return {
      tableData,
      num10CellRender,
      num11CellRender,
      num12CellRender
    }
  }
})
</script>
