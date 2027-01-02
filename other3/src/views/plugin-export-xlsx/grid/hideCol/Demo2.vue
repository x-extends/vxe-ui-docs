<template>
  <div>
    <vxe-button status="primary" @click="exportEvent">导出指定列</vxe-button>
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
  cardNo1: string
  cardNo2: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showFooter: true,
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'id', title: 'ID', width: 80, visible: false },
        {
          title: '商品信息',
          field: 'group1',
          children: [
            { field: 'name', title: '商品名称' },
            { field: 'role', title: '商品分类' }
          ]
        },
        { field: 'sex', title: '销售渠道' },
        {
          field: 'age',
          title: '库存数量',
          formatter ({ cellValue }) {
            return `内容：${cellValue}`
          },
          footerFormatter ({ itemValue }) {
            return `尾部：${itemValue}`
          }
        },
        { field: 'no1', title: '订单编号' },
        { field: 'no2', title: '订单编号（文本）', cellType: 'string' },
        { field: 'cardNo1', title: '交易流水号' },
        { field: 'cardNo2', title: '交易流水号（文本）', cellType: 'string', visible: false }
      ],
      data: [
        { id: 10001, name: '无线蓝牙耳机', role: '数码', sex: '线上', age: 28, no1: '028', no2: '028', cardNo1: '60001234567', cardNo2: '60001234567' },
        { id: 10002, name: '机械键盘', role: '家电', sex: '线下', age: 36, no1: '220', no2: '220', cardNo1: '50001234567', cardNo2: '50001234567' },
        { id: 10003, name: '4K 显示器', role: '食品', sex: '线上', age: 44, no1: '003200', no2: '003200', cardNo1: '70001234567', cardNo2: '70001234567' },
        { id: 10004, name: '智能手表', role: '家居', sex: '线下', age: 38, no1: '02040', no2: '02040', cardNo1: '10001234567', cardNo2: '10001234567' }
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
    exportEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance
      if ($grid) {
        $grid.exportData({
          type: 'xlsx',
          columns: [
            { field: 'seq' },
            { field: 'id' },
            {
              field: 'group1',
              children: [
                { field: 'name' }
              ]
            },
            { field: 'no1' },
            { field: 'cardNo2' }
          ]
        })
      }
    }
  }
})
</script>
