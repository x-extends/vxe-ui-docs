<template>
  <div>
    <vxe-button @click="exportEvent">高级导出</vxe-button>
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
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showFooter: true,
      exportConfig: {
        type: 'pdf'
      },
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        {
          title: '商品信息',
          children: [
            { field: 'name', title: '商品名称' },
            { field: 'role', title: '商品分类' }
          ]
        },
        { field: 'sex', title: '销售渠道' },
        { field: 'age', title: '库存数量' }
      ],
      data: [
        { id: 10001, name: '无线蓝牙耳机', role: '数码', sex: '线上', age: 28, address: '浙江杭州' },
        { id: 10002, name: '机械键盘', role: '服饰', sex: '线下', age: 22, address: '广东广州' },
        { id: 10003, name: '4K 显示器', role: '食品', sex: '线上', age: 32, address: '上海' },
        { id: 10004, name: '智能手表', role: '家居', sex: '线下', age: 24, address: '上海' }
      ],
      footerData: [
        { seq: '合计', name: '共 4 款', age: 666 }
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
        $grid.openExport()
      }
    }
  }
})
</script>
