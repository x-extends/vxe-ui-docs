<template>
  <div>
    <vxe-table
      border
      height="400"
      :data="tableData">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" width="80"></vxe-column>
      <vxe-column title="商品名称" field="name" min-width="140" :filters="nameFilterOptions" :filter-render="nameFilterRender"></vxe-column>
      <vxe-column title="商品编码" field="nickname" width="200" :filters="nicknameFilterOptions" :filter-render="nicknameFilterRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '无线蓝牙耳机', nickname: 'SKU-10001' },
      { id: 10002, name: '机械键盘', nickname: '' },
      { id: 10003, name: '4K 显示器', nickname: 'SKU-10003' }
    ]

    const nameFilterOptions: VxeColumnPropTypes.Filters = [
      { data: '' }
    ]
    const nameFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'ElInput'
    }

    const nicknameFilterOptions: VxeColumnPropTypes.Filters = [
      { data: '' }
    ]
    const nicknameFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'ElInput'
    }

    return {
      tableData,
      nameFilterOptions,
      nameFilterRender,
      nicknameFilterOptions,
      nicknameFilterRender
    }
  }
})
</script>
