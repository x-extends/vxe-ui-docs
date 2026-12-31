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
  title: string
  responsibleBy: string
}

const mockList: RowVO[] = [
  { title: '项目立项', responsibleBy: '项目经理' },
  { title: '需求确认', responsibleBy: '产品经理' },
  { title: '方案设计', responsibleBy: '架构师' },
  { title: '方案评审', responsibleBy: '项目经理' },
  { title: '原型设计', responsibleBy: 'UI设计师' },
  { title: '界面设计', responsibleBy: 'UI设计师' },
  { title: '前端实现', responsibleBy: '前端工程师' },
  { title: '后端实现', responsibleBy: '后端工程师' },
  { title: '数据库设计', responsibleBy: '后端工程师' },
  { title: '接口联调', responsibleBy: '后端工程师' },
  { title: '测试用例编制', responsibleBy: '测试工程师' },
  { title: '功能测试', responsibleBy: '测试工程师' },
  { title: '性能测试', responsibleBy: '测试工程师' },
  { title: '安全测试', responsibleBy: '测试工程师' },
  { title: '性能优化', responsibleBy: '前端工程师' },
  { title: '功能验收', responsibleBy: '项目经理' },
  { title: '上线部署', responsibleBy: '运维工程师' },
  { title: '文档整理', responsibleBy: '产品经理' }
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
