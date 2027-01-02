<template>
  <div>
    <vxe-table
      border
      height="400"
      :data="tableData">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" width="80"></vxe-column>
      <vxe-column title="商品名称" field="name" min-width="140"></vxe-column>
      <vxe-column title="商品分类" field="role" width="200" :filters="roleFilterOptions" :filter-render="roleFilterRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '无线蓝牙耳机', role: '数码' },
      { id: 10002, name: '机械键盘', role: '数码' },
      { id: 10003, name: '空气净化器', role: '家电' },
      { id: 10004, name: '智能台灯', role: '家居' },
      { id: 10005, name: '坚果礼盒', role: '食品' }
    ]

    const roleFilterOptions: VxeColumnPropTypes.Filters = [
      { data: '' }
    ]
    const roleFilterRender: VxeColumnPropTypes.FilterRender & { options: any[] } = {
      name: 'ASelect',
      options: [
        { label: '数码', value: '数码' },
        { label: '家电', value: '家电' },
        { label: '家居', value: '家居' },
        { label: '食品', value: '食品' }
      ]
    }

    return {
      tableData,
      roleFilterOptions,
      roleFilterRender
    }
  }
})
</script>
