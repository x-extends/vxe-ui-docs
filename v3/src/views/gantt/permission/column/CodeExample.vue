<template>
  <div>
    <CodeLight path="gantt/permission/column/Demo1">
      <template #tip>
        <!--列权限-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttPermissionColumn')">
          <div>通过给列配置 <ApiLink name="gantt" prop="permissionCode" /> 权限码后，会根据权限来自动隐藏</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.ganttPermissionColumnD12')">
          <div>查看<vxe-link status="primary" :router-link="{name: 'StartPermission'}">全局权限控制</vxe-link></div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
