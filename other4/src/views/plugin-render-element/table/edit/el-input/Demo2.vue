<template>
  <div>
    <vxe-button @click="insertEvent">新增</vxe-button>
    <vxe-button @click="saveEvent">保存</vxe-button>

    <vxe-table
      ref="tableRef"
      border
      show-overflow
      keep-source
      :edit-rules="editRules"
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
      <vxe-column title="商品编码" field="nickname" width="200" :edit-render="{ autoFocus: true }">
        <template #edit="{ row }">
          <el-input v-model="row.nickname"></el-input>
        </template>
        <template #default="{ row }">
          <span>{{ row.nickname }}</span>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { ElMessageBox } from 'element-plus'
import type { VxeTableInstance, VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
}

const tableRef = ref<VxeTableInstance<RowVO>>()

const editRules = reactive<VxeTablePropTypes.EditRules>({
  nickname: [
    { required: true, content: '请输入' }
  ]
})

const tableData = ref<RowVO[]>([
  { id: 10001, name: '无线蓝牙耳机', nickname: 'SKU-10001' },
  { id: 10002, name: '机械键盘', nickname: '' }
])

const insertEvent = async () => {
  const $table = tableRef.value
  if ($table) {
    const record = {
      name: ''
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
