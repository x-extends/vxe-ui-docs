<template>
  <div>
    <CodeLight path="form/basics/permissionCode/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="表单权限">
          通过给右键菜单选项配置 <ApiLink name="form-item" prop="permissionCode" /> 权限码后，会根据权限来自动隐藏
        </vxe-tip>
        <vxe-tip status="success" title="权限控制">
          查看<vxe-link status="primary" :router-link="{name: 'StartPermission'}">全局权限控制</vxe-link>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
