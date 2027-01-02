<template>
  <div>
    <vxe-table
      border
      show-overflow
      height="500"
      :column-config="columnConfig"
      :cell-config="cellConfig"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="商品名称"></vxe-column>
      <vxe-column field="num1" title="饼图组 - 环形" width="180" :cell-render="num1CellRender"></vxe-column>
      <vxe-column field="num2" title="饼图组 - 实心" width="180" :cell-render="num2CellRender"></vxe-column>
      <vxe-column field="num3" title="饼图组 - 多种混合" width="180" :cell-render="num3CellRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTablePropTypes, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  num1: number[][]
  num2: number[][]
  num3: number[][]
}

export default Vue.extend({
  data () {
    const columnConfig: VxeTablePropTypes.ColumnConfig = {
      resizable: true
    }

    const cellConfig: VxeTablePropTypes.CellConfig = {
      padding: {
        top: false,
        bottom: false
      }
    }

    const tableData: RowVO[] = [
      { id: 101, name: '无线蓝牙耳机', num1: [[30, 70], [50, 50], [70, 30]], num2: [[20, 30, 50], [60, 40], [33, 67]], num3: [[47, 67, 67], [77, 100], [77, 100, 8, 55, 100, 77, 142]] },
      { id: 102, name: '机械键盘', num1: [[60, 40], [33, 67], [50, 50]], num2: [[200, 400, 500], [30, 70], [50, 50]], num3: [[60, 83, 33], [88, 40], [22, 100, 9, 55, 111, 86, 100]] },
      { id: 103, name: '4K 显示器', num1: [[27, 78], [84, 16], [63, 37]], num2: [[10, 80, 10], [60, 40], [33, 67]], num3: [[84, 11, 14], [100, 220], [7, 100, 11, 77, 105, 77, 100]] },
      { id: 104, name: '智能手表', num1: [[50, 50], [25, 75], [80, 20]], num2: [[80, 10, 10], [30, 70], [50, 50]], num3: [[25, 71, 67], [77, 702], [33, 100, 77, 66, 174, 69, 100]] },
      { id: 105, name: '便携音箱', num1: [[67, 33], [80, 20], [45, 55]], num2: [[18, 30, 26], [70, 30], [27, 73]], num3: [[100, 29, 55], [53, 8], [77, 100, 66, 33, 100, 97, 100]] },
      { id: 106, name: '移动电源', num1: [[17, 83], [35, 65], [50, 50]], num2: [[14, 33, 26], [40, 60], [85, 15]], num3: [[66, 100, 67], [330, 546], [11, 100, 58, 72, 100, 178, 100]] },
      { id: 107, name: '车载支架', num1: [[86, 14], [60, 40], [72, 28]], num2: [[20, 5, 15], [90, 10], [50, 50]], num3: [[60, 9, 5], [120, 100], [22, 100, 77, 44, 10, 77, 198]] },
      { id: 108, name: '智能台灯', num1: [[99, 1], [55, 45], [63, 37]], num2: [[10, 20, 30], [80, 20], [36, 64]], num3: [[55, 76, 67], [77, 100], [77, 100, 65, 97, 9, 59, 100]] },
      { id: 109, name: '空气净化器', num1: [[8, 92], [75, 25], [48, 52]], num2: [[14, 20, 36], [65, 35], [30, 70]], num3: [[97, 60, 41], [747, 52], [73, 100, 78, 81, 100, 77, 174]] },
      { id: 1010, name: '扫地机器人', num1: [[22, 78], [45, 55], [72, 28]], num2: [[200, 400, 500], [10, 90], [58, 42]], num3: [[17, 10, 31], [75, 85], [14, 250, 59, 44, 16, 50, 100]] }
    ]

    const num1CellRender: VxeColumnPropTypes.CellRender = {
      name: 'pies',
      children: [
        {
          props: {
            ring: { diameter: '60%' }
          }
        },
        {
          props: {
            ring: { diameter: '60%' }
          }
        },
        {
          props: {
            ring: { diameter: '60%' }
          }
        }
      ]
    }

    const num2CellRender: VxeColumnPropTypes.CellRender = {
      name: 'pies',
      children: [
        {
          props: {
            colors: ['#FFDB5C', '#91C7AE', '#D48265'],
            tooltip: {
              formatter: '值：{value}'
            }
          }
        },
        {
          props: {
            colors: ['#73C0DE', '#F0F0F0'],
            tooltip: {
              formatter: '值：{value}'
            }
          }
        },
        {
          props: {
            colors: ['#9FE080', '#E14B4B'],
            tooltip: {
              formatter: '值：{value}'
            }
          }
        }
      ]
    }

    const num3CellRender: VxeColumnPropTypes.CellRender = {
      name: 'pies',
      children: [
        {
          props: {
            colors: ['#FFDB5C', '#D48265'],
            ring: { diameter: '60%' },
            label: {
              formatter: '概况'
            },
            tooltip: {
              formatter: '值：{value}'
            }
          }
        },
        {
          props: {
            colors: ['#73C0DE', '#F0F0F0'],
            tooltip: {
              formatter: '值：{value}'
            }
          }
        },
        {
          props: {
            colors: ['#FFDB5C', '#91C7AE', '#D48265', '#73C0DE'],
            tooltip: {
              formatter: '值：{value}'
            }
          }
        }
      ]
    }

    return {
      columnConfig,
      cellConfig,
      tableData,
      num1CellRender,
      num2CellRender,
      num3CellRender
    }
  }
})
</script>
