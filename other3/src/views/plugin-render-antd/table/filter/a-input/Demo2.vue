<template>
  <div>
    <vxe-table
      border
      height="400"
      ref="tableRef"
      :data="tableData">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" width="80"></vxe-column>
      <vxe-column title="商品名称" field="name" min-width="140" :filters="nameFilterOptions" :filter-render="nameFilterRender"></vxe-column>
      <vxe-column title="商品编码" field="nickname" width="200" :filters="nicknameFilterOptions" :filter-render="{}" :filter-method="nicknameFilterMethod">
        <template #filter="{ column }">
          <div v-for="(option, index) in column.filters" :key="index">
            <a-input v-model="option.data" @change="changeFilterOption(option)"></a-input>
          </div>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTableInstance, VxeColumnPropTypes } from 'vxe-table'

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
      name: 'AInput'
    }

    const nicknameFilterOptions: VxeColumnPropTypes.Filters = [
      { data: '' }
    ]

    const nicknameFilterMethod: VxeColumnPropTypes.FilterMethod = ({ option, row, column }) => {
      if (option.data) {
        return `${row[column.field]}`.indexOf(option.data) > -1
      }
      return true
    }

    return {
      tableData,
      nameFilterOptions,
      nameFilterRender,
      nicknameFilterOptions,
      nicknameFilterMethod
    }
  },
  methods: {
    changeFilterOption (option: VxeColumnPropTypes.FilterItem) {
      const $table = (this.$refs.tableRef as VxeTableInstance<RowVO>)
      if ($table) {
        $table.updateFilterOptionStatus(option, !!option.data)
      }
    }
  }
})
</script>
