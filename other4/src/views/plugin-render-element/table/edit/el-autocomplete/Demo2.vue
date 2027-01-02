<template>
  <div>
    <vxe-button @click="insertEvent">新增</vxe-button>
    <vxe-button @click="saveEvent">保存</vxe-button>

    <vxe-table
      ref="tableRef"
      border
      show-overflow
      keep-source
      :edit-config="{ trigger: 'click', mode: 'row'}"
      :data="tableData"
    >
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" title="序号" width="80"></vxe-column>
      <vxe-column title="商品名称" field="name" min-width="140" :edit-render="{ autoFocus: true }">
        <template #edit="{ row }">
          <el-input v-model="row.name"></el-input>
        </template>
        <template #default="{ row }">
          <span>{{ row.name }}</span>
        </template>
      </vxe-column>
      <vxe-column title="商品分类" field="role" width="200" :edit-render="{ autoFocus: true }">
        <template #edit="{ row }">
          <el-autocomplete v-model="row.role" :fetch-suggestions="roleFetchSuggestions"></el-autocomplete>
        </template>
        <template #default="{ row }">
          <span>{{ row.role }}</span>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { ElMessageBox } from 'element-plus'
import type { VxeTableInstance } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
}

const tableRef = ref<VxeTableInstance<RowVO>>()

const restaurants = [
  { value: '家居', name: '家居' },
  { value: '数码', name: '数码' },
  { value: '服饰', name: '服饰' },
  { value: '食品', name: '食品' }
]

const tableData = ref<RowVO[]>([
  { id: 10001, name: '无线蓝牙耳机', role: '' },
  { id: 10002, name: '机械键盘', role: '数码' }
])

const roleFetchSuggestions = (queryString: any, cb: (params: any) => void) => {
  const results = queryString ? restaurants.filter(item => (item.name.toLowerCase().indexOf(queryString.toLowerCase()) === 0)) : restaurants
  // 模拟后端接口
  setTimeout(() => {
    cb(results)
  }, 500 * Math.random())
}

const insertEvent = async () => {
  const $table = tableRef.value
  if ($table) {
    const record = {
      name: '',
      role: ''
    }
    const { row: newRow } = await $table.insert(record)
    $table.setEditRow(newRow)
  }
}

const saveEvent = () => {
  const $table = tableRef.value
  if ($table) {
    const { insertRecords, removeRecords, updateRecords } = $table.getRecordset()
    if (insertRecords.length || removeRecords.length || updateRecords.length) {
      ElMessageBox.alert(`insertRecords=${insertRecords.length}; removeRecords=${removeRecords.length}; updateRecords=${updateRecords.length}`)
    } else {
      ElMessageBox.alert('数据未改动！')
    }
  }
}
</script>
