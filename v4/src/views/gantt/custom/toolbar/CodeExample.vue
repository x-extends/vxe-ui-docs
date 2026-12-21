<template>
  <div>
    <CodeLight path="gantt/custom/toolbar/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="个性化设置">
          <div>通过设置 <ApiLink name="gantt" prop="toolbar-config" />.<ApiLink name="gantt" prop="custom" /> 启用列个性化设置功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/custom/toolbar/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="分组列头">
          <div>通过 <ApiLink name="gantt" prop="custom-config" />.<ApiLink name="gantt" prop="immediate" /> 让个性化设置实时生效，支持分组列头调整</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
