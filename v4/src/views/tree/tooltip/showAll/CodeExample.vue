<template>
  <div>
    <CodeLight path="tree/tooltip/showAll/Demo1">
      <template #tip>
        <!--显示全部提示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeTooltipShowAll')">
          <div>通过 <ApiLink name="tree" prop="tooltip-config" />.<ApiLink name="tree" prop="showAll" /> 设置全部显示提示，不管文本是否溢出都会显示，示例中通过开关动态切换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
