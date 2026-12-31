<template>
  <vxe-pulldown class="role-select-pulldown" v-model="showPopup" :popup-config="{ trigger: 'manual' }" show-popup-shadow>
    <template #default>
      <vxe-input :value="value" prefix-icon="vxe-icon-company" @focus="focusEvent"></vxe-input>
    </template>
    <template #dropdown>
      <div class="dropdown-table-body">
        <vxe-grid v-bind="gridOptions" @cell-click="cellClickEvent"></vxe-grid>
      </div>
    </template>
  </vxe-pulldown>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridProps } from 'vxe-table'

interface RowVO {
  name: string
  role: string
  sex: string
}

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

export default Vue.extend({
  props: {
    value: String
  },
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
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
    }

    return {
      showPopup: false,
      gridOptions
    }
  },
  methods: {
    cellClickEvent ({ row }) {
      this.$emit('input', row.responsibleBy)
      this.showPopup = false
    },
    focusEvent () {
      this.$nextTick(() => {
        this.showPopup = true
      })
    }
  }
})
</script>

<style lang="scss" scoped>
.role-select-pulldown {
  width: 100%;
}
.dropdown-table-body {
  width: 320px;
}
</style>
