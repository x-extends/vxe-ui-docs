<template>
  <div>
    <p>
      <vxe-button mode="text" permission-code="HomePage">文本按钮</vxe-button>
    </p>
    <p>
      <vxe-button permission-code="UserManagePage">普通按钮</vxe-button>
    </p>
    <p>
      <vxe-button-group :options="btnList" permission-code="HomePage"></vxe-button-group>
    </p>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeButtonGroupPropTypes } from 'vxe-pc-ui'

export default Vue.extend({
  data () {
    const btnList: VxeButtonGroupPropTypes.Options = [
      { content: '按钮1', status: 'warning', name: 1, permissionCode: 'HomePage' },
      { content: '按钮1（无权限显示）', status: 'success', name: 2, permissionCode: 'UserDownloadPage' },
      { content: '按钮1', status: 'error', name: 3, permissionCode: 'UserManagePage' }
    ]

    return {
      btnList
    }
  }
})
</script>
