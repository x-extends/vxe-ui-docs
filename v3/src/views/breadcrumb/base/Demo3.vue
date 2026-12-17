<template>
  <div>
    <p>
      <vxe-breadcrumb @click="clickBreadcrumb">
        <vxe-breadcrumb-item title="首页"></vxe-breadcrumb-item>
        <vxe-breadcrumb-item title="系统设置"></vxe-breadcrumb-item>
        <vxe-breadcrumb-item title="菜单设置"></vxe-breadcrumb-item>
      </vxe-breadcrumb>
    </p>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeBreadcrumbDefines } from 'vxe-pc-ui'

export default Vue.extend({
  methods: {
    clickBreadcrumb (params: VxeBreadcrumbDefines.ClickEventParams) {
      VxeUI.modal.message({ content: `点击了 ${params.option.title}`, status: 'info' })
    }
  }
})
</script>
