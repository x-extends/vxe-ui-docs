<template>
  <div>
    <vxe-tooltip content="hover 提示内容" permission-code="HomePage">
      <vxe-button>Hover 触发</vxe-button>
    </vxe-tooltip>
    <vxe-tooltip content="hover 提示内容" permission-code="UserManagePage">
      <vxe-button>Hover 触发</vxe-button>
    </vxe-tooltip>
    <vxe-tooltip content="hover 提示内容" permission-code="UserDownloadPage">
      <vxe-button>Hover 触发（无权限显示）</vxe-button>
    </vxe-tooltip>
  </div>
</template>
