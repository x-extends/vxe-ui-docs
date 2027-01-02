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
      <vxe-column title="上架日期" field="date1" width="200" :edit-render="{ autofocus: '.el-input__inner' }">
        <template #edit="{ row }">
          <el-date-picker v-model="row.date1" type="date" value-format="YYYY-MM-DD"></el-date-picker>
        </template>
        <template #default="{ row }">
          <span>{{ row.date1 }}</span>
        </template>
      </vxe-column>
      <vxe-column title="创建时间" field="date2" width="200" :edit-render="{ autofocus: '.el-input__inner' }">
        <template #edit="{ row }">
          <el-date-picker v-model="row.date2" type="datetime" value-format="YYYY-MM-DD HH:mm:ss"></el-date-picker>
        </template>
        <template #default="{ row }">
          <span>{{ row.date2 }}</span>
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
  date1: string
  date2: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '无线蓝牙耳机', date1: '', date2: '' },
      { id: 10002, name: '机械键盘', date1: '2018-01-01', date2: '2018-01-01 10:10:30' }
    ]

    return {
      tableData
    }
  },
  methods: {
    async insertEvent  () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const record = {
          name: '',
          date1: '',
          date2: ''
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
