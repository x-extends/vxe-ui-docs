<template>
  <div>
    <vxe-table
      border
      show-overflow
      :menu-config="menuConfig"
      :data="tableData">
      <vxe-column type="checkbox" width="50"></vxe-column>
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column title="商品名称" field="name"></vxe-column>
      <vxe-column title="商品编码" field="nickname"></vxe-column>
      <vxe-column title="库存数量" field="age"></vxe-column>
      <vxe-column title="商品分类" field="role"></vxe-column>
      <vxe-column title="发货地" field="address"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const menuConfig: VxeTablePropTypes.MenuConfig = {
      body: {
        options: [
          [
            { code: 'CLEAR_CELL', name: '清除值' },
            { code: 'REVERT_CELL', name: '还原值' }
          ],
          [
            { code: 'PRINT_ALL', name: '打印（Ctrl+P）', prefixConfig: { icon: 'vxe-icon-print' } },
            { code: 'EXPORT_ROW', name: '导出当前行.csv', prefixConfig: { icon: 'vxe-icon-download' } },
            { code: 'EXPORT_ALL', name: '导出全部数据.csv', prefixConfig: { icon: 'vxe-icon-download' } }
          ]
        ]
      }
    }

    const tableData: RowVO[] = [
      { id: 10001, name: '无线蓝牙耳机', nickname: 'SKU-10001', role: '数码', sex: '线上', age: 28, address: '广东深圳' },
      { id: 10002, name: '机械键盘', nickname: 'SKU-10002', role: '服饰', sex: '线下', age: 22, address: '广东广州' },
      { id: 10003, name: '4K 显示器', nickname: 'SKU-10003', role: '食品', sex: '线上', age: 32, address: '上海' },
      { id: 10004, name: '智能手表', nickname: 'SKU-10004', role: '家居', sex: '线下', age: 23, address: '广东深圳' },
      { id: 10005, name: '便携音箱', nickname: 'SKU-10005', role: '数码', sex: '线下', age: 30, address: '上海' }
    ]

    return {
      menuConfig,
      tableData
    }
  }
})
</script>
