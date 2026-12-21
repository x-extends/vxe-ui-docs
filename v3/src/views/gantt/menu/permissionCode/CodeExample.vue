<template>
  <div>
    <CodeLight path="gantt/menu/permissionCode/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="权限码">
          <div>通过给右键菜单选项配置 <ApiLink name="gantt" prop="permissionCode" /> 权限码后，会根据权限来自动隐藏</div>
        </vxe-tip>
        <vxe-tip status="success" title="查看全局权限控制">
          <div>点击查看<vxe-link status="primary" :router-link="{name: 'StartPermission'}">全局权限控制</vxe-link>的详细文档说明</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
