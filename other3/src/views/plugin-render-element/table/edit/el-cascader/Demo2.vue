<template>
  <div>
    <vxe-button @click="insertEvent">新增</vxe-button>
    <vxe-button @click="saveEvent">保存</vxe-button>

    <vxe-table
      border
      show-overflow
      keep-source
      ref="tableRef"
      :edit-config="{ trigger: 'click', mode: 'row'}"
      :data="tableData">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" title="序号" width="80"></vxe-column>
      <vxe-column title="商品名称" field="name" min-width="140" :edit-render="{ autofocus: '.el-input__inner' }">
        <template #edit="{ row }">
          <el-input v-model="row.name"></el-input>
        </template>
        <template #default="{ row }">
          <span>{{ row.name }}</span>
        </template>
      </vxe-column>
      <vxe-column title="发货地区" field="region" width="200" :edit-render="{}">
        <template #edit="{ row }">
          <el-cascader v-model="row.region" :options="regionList"></el-cascader>
        </template>
        <template #default="{ row }">
          <span>{{ formatRegionLabel(row.region) }}</span>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { MessageBox } from 'element-ui'
import type { VxeTableInstance } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  region: number[]
}

interface RegionVO {
  label: string
  value: number
  children?: RegionVO[]
}

export default Vue.extend({
  data () {
    const regionList: RegionVO[] = [
      {
        label: '北京',
        value: 1,
        children: [
          { value: 3, label: '东城区' },
          { value: 4, label: '西城区' }
        ]
      },
      {
        label: '上海',
        value: 21,
        children: [
          { value: 23, label: '黄浦区' },
          { value: 24, label: '卢湾区' }
        ]
      },
      {
        label: '广东',
        value: 42,
        children: [
          { value: 43, label: '广州市' },
          { value: 67, label: '深圳市' }
        ]
      }
    ]

    const tableData: RowVO[] = [
      { id: 10001, name: '无线蓝牙耳机', region: [] },
      { id: 10002, name: '机械键盘', region: [21, 24] }
    ]

    return {
      regionList,
      tableData
    }
  },
  methods: {
    getLabelByValue (vals: number[], list: RegionVO[], separator = '-') {
      let currentList = list
      const labels: string[] = []
      for (let i = 0; i < vals.length; i++) {
        const targetValue = vals[i]
        const found = currentList.find(item => item.value === targetValue)
        if (!found) {
          return ''
        }
        labels.push(found.label)
        if (i < vals.length - 1) {
          if (!found.children) {
            return ''
          }
          currentList = found.children
        }
      }
      return labels.join(separator)
    },
    formatRegionLabel (regionVals: number[]) {
      return this.getLabelByValue(regionVals, this.regionList)
    },
    async insertEvent  () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const record = {
          name: '',
          region: []
        }
        const { row: newRow } = await $table.insert(record)
        $table.setEditRow(newRow)
      }
    },
    saveEvent  () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const { insertRecords, removeRecords, updateRecords } = $table.getRecordset()
        if (insertRecords.length || removeRecords.length || updateRecords.length) {
          MessageBox.alert(`insertRecords=${insertRecords.length}; removeRecords=${removeRecords.length}; updateRecords=${updateRecords.length}`)
        } else {
          MessageBox.alert('数据未改动！')
        }
      }
    }
  }
})
</script>
