<template>
  <div>
    <CodeLight path="button/dropdown/permissionCode/Demo1">
      <template #tip>
        <!--权限码-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonDropdownPermissionCode')">
          <div>会根据权限自动隐藏</div>
        </vxe-tip>
        <vxe-tip status="success" title="权限控制">
          <div>查看<vxe-link status="primary" :router-link="{name: 'StartPermission'}">全局权限控制</vxe-link></div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
