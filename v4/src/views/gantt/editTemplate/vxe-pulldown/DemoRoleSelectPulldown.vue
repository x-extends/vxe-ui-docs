<template>
  <vxe-pulldown v-model="showPopup" class="role-select-pulldown" :popup-config="{ trigger: 'manual' }" show-popup-shadow>
    <template #default>
      <vxe-input :model-value="modelValue" prefix-icon="vxe-icon-company" @focus="focusEvent"></vxe-input>
    </template>
    <template #dropdown>
      <div class="dropdown-table-body">
        <vxe-grid v-bind="gridOptions" @cell-click="cellClickEvent"></vxe-grid>
      </div>
    </template>
  </vxe-pulldown>
</template>

<script lang="ts" setup>
import { nextTick, ref, reactive } from 'vue'
import { VxeGridProps, VxeGridEvents } from 'vxe-table'

interface RowVO {
  name: string
  role: string
  sex: string
}

defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

const emit = defineEmits([
  'update:modelValue'
])

const showPopup = ref(false)

const mockList: RowVO[] = [
  { name: '项目经理', role: '开发工程师', sex: '前端' },
  { name: '前端工程师', role: '测试工程师', sex: '测试' },
  { name: '后端工程师', role: '产品经理', sex: '前端' },
  { name: '后端工程师', role: '设计师', sex: '测试' },
  { name: '测试工程师', role: '开发工程师', sex: '前端' },
  { name: '项目经理', role: '开发工程师', sex: '前端' },
  { name: '后端工程师', role: '设计师', sex: '测试' },
  { name: '前端工程师', role: '开发工程师', sex: '前端' },
  { name: '项目经理', role: '测试工程师', sex: '测试' },
  { name: '测试工程师', role: '开发工程师', sex: '前端' },
  { name: '测试工程师', role: '测试工程师', sex: '测试' },
  { name: '项目经理', role: '开发工程师', sex: '前端' },
  { name: '前端工程师', role: '产品经理', sex: '测试' },
  { name: '测试工程师', role: '开发工程师', sex: '测试' },
  { name: '项目经理', role: '产品经理', sex: '前端' },
  { name: '项目经理', role: '开发工程师', sex: '测试' },
  { name: '后端工程师', role: '产品经理', sex: '前端' },
  { name: '前端工程师', role: '产品经理', sex: '测试' }
]

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  autoResize: true,
  loading: false,
  height: 300,
  rowConfig: {
    isHover: true
  },
  columns: [
    { field: 'title', title: '任务名称' },
    { field: 'responsibleBy', title: '负责人' }
  ],
  data: mockList
})

const cellClickEvent: VxeGridEvents.CellClick<RowVO> = ({ row }) => {
  emit('update:modelValue', row.responsibleBy)
  showPopup.value = false
}

const focusEvent = () => {
  nextTick(() => {
    showPopup.value = true
  })
}
</script>

<style lang="scss" scoped>
.role-select-pulldown {
  width: 100%;
}
.dropdown-table-body {
  width: 320px;
}
</style>
