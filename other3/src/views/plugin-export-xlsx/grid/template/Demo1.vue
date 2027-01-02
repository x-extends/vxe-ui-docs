<template>
  <div>
    <vxe-button status="primary" @click="exportEvent">直接导出 XLSX 文件</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #describe_default="{ row }">
        <div>商品编号：{{ row.no1 }}</div>
        <div>商品分类：{{ row.role }}</div>
        <div>库存数量：{{ row.age }}</div>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridInstance, VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  no1: string
  no2: string
  describe: string
}

export default Vue.extend({
  data () {
    const sexCellRender: VxeColumnPropTypes.CellRender = {
      name: 'FormatSelect',
      options: [
        { label: '线下', value: '0' },
        { label: '线上', value: '1' }
      ]
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      exportConfig: {
        async sheetMethod (params) {
          const { worksheet } = params
          worksheet.eachRow((excelRow, i) => {
            // 设置行高
            if (i > 2) {
              excelRow.height = 80
            }
          })
        }
      },
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        {
          title: '商品信息',
          children: [
            { field: 'name', title: '商品名称' },
            { field: 'sex', title: '销售渠道', cellRender: sexCellRender }
          ]
        },
        {
          field: 'describe',
          title: '商品详情',
          exportMethod ({ row }) {
            return `自定义商品编号：${row.no1}\n自定义商品分类：${row.role}\n自定义库存数量：${row.age}`
          },
          slots: {
            default: 'describe_default'
          }
        }
      ],
      data: [
        { id: 10001, name: '无线蓝牙耳机', role: '数码', sex: '1', age: 28, no1: '028', no2: '028', describe: '' },
        { id: 10002, name: '机械键盘', role: '家电', sex: '0', age: 36, no1: '220', no2: '220', describe: '' },
        { id: 10003, name: '4K 显示器', role: '食品', sex: '1', age: 44, no1: '003200', no2: '003200', describe: '' },
        { id: 10004, name: '智能手表', role: '家居', sex: '0', age: 38, no1: '02040', no2: '02040', describe: '' }
      ]
    }

    return {
      gridOptions,
      sexCellRender
    }
  },
  methods: {
    exportEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.exportData({
          type: 'xlsx'
        })
      }
    }
  }
})
</script>
