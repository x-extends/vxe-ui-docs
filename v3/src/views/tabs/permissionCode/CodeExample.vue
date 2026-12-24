<template>
  <div>
    <CodeLight path="tabs/permissionCode/Demo1">
      <template #tip>
        <!--权限码-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsPermissionCode')">
          <div>会根据权限自动隐藏</div>
        </vxe-tip>
        <!--权限控制-->
        <vxe-tip status="success" :title="$t('app.compTips.tabsPermissionCodeD12')">
          <div>查看<vxe-link status="primary" :router-link="{name: 'StartPermission'}">全局权限控制</vxe-link></div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/permissionCode/Demo2">
      <template #tip>
        <!--配置式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsPermissionCodeD21')">
          <div>演示 <ApiLink name="tabs" /> 的配置式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
