<template>
  <div>
    <CodeLight path="link/permissionCode/Demo1">
      <template #tip>
        <!--权限码-->
        <vxe-tip status="primary" :title="$t('app.compMenu.linkPermissionCode')">
          <div>通过 <ApiLink name="link" prop="permission-code" /> 设置权限码，会根据权限自动隐藏</div>
        </vxe-tip>
        <!--权限控制-->
        <vxe-tip status="success" :title="$t('app.compTips.linkPermissionCodeD12')">
          <div>查看<vxe-link status="primary" :router-link="{name: 'StartPermission'}">全局权限控制</vxe-link></div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
