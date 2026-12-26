<template>
  <div>
    <div style="width: 260px">
      <vxe-menu v-model="selectNav" :options="navList"></vxe-menu>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeMenuPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const navList: VxeMenuPropTypes.Options = [
      { name: 'home', title: '开发指南', permissionCode: 'HomePage', routerLink: { name: 'StartUIInstall' } },
      {
        name: 'formGroup',
        title: '表单文档',
        permissionCode: 'UserManagePage',
        children: [
          { name: 'form', title: '表单', permissionCode: 'UserManagePage', routerLink: { name: 'ComponentFormBasicsBase' } }
        ]
      },
      {
        name: 'tableGroup',
        title: '表格文档',
        permissionCode: 'UserManagePage',
        children: [
          { name: 'table', title: '基础表格', permissionCode: 'UserManagePage', routerLink: { name: 'ComponentTableBaseBasic' } },
          { name: 'grid', title: '配置式表格（无权限显示）', permissionCode: 'UserDownloadPage', routerLink: { name: 'ComponentGridBaseBasic' } }
        ]
      }
    ]

    return {
      selectNav: 'user',
      navList
    }
  }
})
</script>
