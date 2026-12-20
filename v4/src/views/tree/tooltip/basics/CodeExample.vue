<template>
  <div>
    <CodeLight path="tree/tooltip/basics/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="文本超出提示">
          <div>通过 <ApiLink name="tree" prop="tooltip-config" />.<ApiLink name="tree" prop="mode" /> 设置提示类型，默认 mode 为 tooltip，节点文本超出时显示工具提示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/tooltip/basics/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="显示原生 title">
          <div>通过 <ApiLink name="tree" prop="tooltip-config" />.<ApiLink name="tree" prop="mode" /> 设置为 title，鼠标悬停时显示浏览器原生 title 提示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/tooltip/basics/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="超出截取不显示提示">
          <div>通过 <ApiLink name="tree" prop="tooltip-config" />.<ApiLink name="tree" prop="mode" /> 设置为 ellipsis，文本超出时自动截取，不显示提示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
