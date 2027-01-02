<template>
  <div>
    <vxe-button @click="insertEvent">新增</vxe-button>
    <vxe-button @click="saveEvent">保存</vxe-button>

    <vxe-table
      ref="tableRef"
      border
      show-overflow
      keep-source
      :edit-config="{ trigger: 'click', mode: 'row', showStatus: true}"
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
      <vxe-column title="销售渠道" field="sex" width="200" :edit-render="{}">
        <template #default="{ row }">
          <span>{{ formatSexLabel([row.sex]) }}</span>
        </template>
        <template #edit="{ row }">
          <el-select v-model="row.sex">
            <el-option v-for="item in sexOptions" :key="item.value" :value="item.value" :label="item.label"></el-option>
          </el-select>
        </template>
      </vxe-column>
      <vxe-column title="销售渠道（多选）" field="sexList" width="200" :edit-render="{}">
        <template #default="{ row }">
          <span>{{ formatSexLabel(row.sexList) }}</span>
        </template>
        <template #edit="{ row }">
          <el-select v-model="row.sexList" multiple>
            <el-option v-for="item in sexOptions" :key="item.value" :value="item.value" :label="item.label"></el-option>
          </el-select>
        </template>
      </vxe-column>
      <vxe-column title="商品分类" field="role" width="200" :edit-render="{}">
        <template #default="{ row }">
          <span>{{ row.role }}</span>
        </template>
        <template #edit="{ row }">
          <el-select v-model="row.role" :loading="roleLoading" :remote-method="roleRemoteMethod" filterable remote remote-show-suffix>
            <el-option v-for="item in roleOptions" :key="item.value" :value="item.value" :label="item.label"></el-option>
          </el-select>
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
  sex: string
  sexList: string[]
}

const tableRef = ref<VxeTableInstance<RowVO>>()

const sexOptions = ref([
  { label: '线上', value: '1' },
  { label: '线下', value: '0' }
])

const allList = [
  { label: '数码', value: '数码' },
  { label: '家电', value: '家电' },
  { label: '服饰', value: '服饰' },
  { label: '食品', value: '食品' }
]
const roleOptions = ref<any[]>([])
const roleLoading = ref(false)

const tableData = ref<RowVO[]>([
  { id: 10001, name: '无线蓝牙耳机', role: '数码', sex: '1', sexList: [] },
  { id: 10002, name: '机械键盘', role: '家电', sex: '', sexList: ['0', '1'] },
  { id: 10003, name: '4K 显示器', role: '', sex: '', sexList: ['0'] }
])

const formatSexLabel = (sexList: string[]) => {
  if (sexList) {
    return sexList.map(sex => {
      const item = sexOptions.value.find(item => item.value === sex)
      return item ? item.label : sex
    }).join(',')
  }
  return ''
}

const roleRemoteMethod = (query: string) => {
  if (query) {
    roleLoading.value = true
    setTimeout(() => {
      roleLoading.value = false
      roleOptions.value = allList.filter((item) => {
        return item.label.toLowerCase().includes(query.toLowerCase())
      })
    }, 200)
  } else {
    roleOptions.value = []
  }
}

const insertEvent = async () => {
  const $table = tableRef.value
  if ($table) {
    const record = {
      name: '',
      role: '',
      sex: '',
      sexList: []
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
