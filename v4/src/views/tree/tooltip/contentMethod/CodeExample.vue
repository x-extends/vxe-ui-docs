<template>
  <div>
    <CodeLight path="tree/tooltip/contentMethod/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="来自定义显示内容">
          <div>通过 <ApiLink name="tree" prop="tooltip-config" />.<ApiLink name="tree" prop="contentMethod" /> 自定义提示内容，示例中根据 node.id 返回「自定义内容：xxx」</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
