<template>
  <div>
    <vxe-button status="primary" @click="exportEvent">直接导出 XLSX 文件</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  no1: string
  no2: string
}

export default Vue.extend({
  data () {
    const sexCellRender = {
      name: 'FormatSelect',
      options: [
        { label: '线下', value: '0' },
        { label: '线上', value: '1' }
      ]
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showFooter: true,
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        {
          title: '商品信息',
          children: [
            { field: 'name', title: '商品名称' },
            { field: 'role', title: '商品分类' }
          ]
        },
        { field: 'sex', title: '销售渠道', cellRender: sexCellRender },
        {
          field: 'age',
          title: '库存数量',
          exportMethod ({ row }) {
            return `内容：${row.age}`
          },
          footerExportMethod ({ row }) {
            return `尾部：${row.age}`
          }
        },
        { field: 'no1', title: '订单编号' },
        { field: 'no2', title: '订单编号（文本）', cellType: 'string' }
      ],
      data: [
        { id: 10001, name: '无线蓝牙耳机', role: '数码', sex: '1', age: 28, no1: '028', no2: '028' },
        { id: 10002, name: '机械键盘', role: '家电', sex: '0', age: 36, no1: '220', no2: '220' },
        { id: 10003, name: '4K 显示器', role: '食品', sex: '1', age: 44, no1: '003200', no2: '003200' },
        { id: 10004, name: '智能手表', role: '家居', sex: '0', age: 38, no1: '02040', no2: '02040' }
      ],
      footerData: [
        { seq: '合计', name: '共 4 款', age: '999', no1: '356' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    exportEvent  () {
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
