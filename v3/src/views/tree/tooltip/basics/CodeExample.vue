<template>
  <div>
    <CodeLight path="tree/tooltip/basics/Demo1">
      <template #tip>
        <!--文本超出提示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeTooltipBasics')">
          <div>通过 <ApiLink name="tree" prop="tooltip-config" />.<ApiLink name="tree" prop="mode" /> 设置提示类型，默认 mode 为 tooltip，节点文本超出时显示工具提示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/tooltip/basics/Demo2">
      <template #tip>
        <!--显示原生 title-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeTooltipBasicsD21')">
          <div>通过 <ApiLink name="tree" prop="tooltip-config" />.<ApiLink name="tree" prop="mode" /> 设置为 title，鼠标悬停时显示浏览器原生 title 提示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/tooltip/basics/Demo3">
      <template #tip>
        <!--超出截取不显示提示-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeTooltipBasicsD31')">
          <div>通过 <ApiLink name="tree" prop="tooltip-config" />.<ApiLink name="tree" prop="mode" /> 设置为 ellipsis，文本超出时自动截取，不显示提示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
