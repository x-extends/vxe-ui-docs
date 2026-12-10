<template>
  <div>
    <vxe-button @contextmenu="showMenuEvent">右键显示</vxe-button>
    <vxe-context-menu v-model="showMenu" v-bind="menuOptions" v-on="menuEvents"></vxe-context-menu>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import { VxeUI, VxeContextMenuProps, VxeButtonEvents, VxeContextMenuListeners } from 'vxe-pc-ui'

const showMenu = ref(false)
const menuOptions = reactive<VxeContextMenuProps>({
  x: 0,
  y: 0,
  options: [
    [
      { code: '11', name: '新增', permissionCode: 'UserManagePage' },
      { code: '22', name: '删除（无权限操作）', permissionCode: 'DeleteUserBtn1' },
      {
        code: '33',
        name: '审批',
        children: [
          { code: '44', name: '通过（无权限显示）', permissionCode: 'CopyUserBtn1' },
          { code: '55', name: '不通过' }
        ]
      },
      { code: '66', name: '查看' }
    ],
    [
      {
        code: '111',
        name: '更多操作（无权限显示）',
        permissionCode: 'UserDownloadPage',
        children: [
          { code: '113', name: '编辑' },
          { code: '114', name: '取消' }
        ]
      },
      { code: '110', name: '驳回' }
    ]
  ]
})

const menuEvents: VxeContextMenuListeners = {
  optionClick ({ option }) {
    VxeUI.modal.message({
      content: `点击了 ${option.code}`,
      status: 'success'
    })
  }
}

const showMenuEvent: VxeButtonEvents.Click = ({ $event }) => {
  $event.preventDefault()
  $event.stopPropagation()
  menuOptions.x = $event.clientX
  menuOptions.y = $event.clientY
  showMenu.value = true
}
</script>
