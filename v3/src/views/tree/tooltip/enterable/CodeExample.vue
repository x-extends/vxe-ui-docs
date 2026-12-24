<template>
  <div>
    <CodeLight path="tree/tooltip/enterable/Demo1">
      <template #tip>
        <!--鼠标可进入-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeTooltipEnterable')">
          <div>通过 <ApiLink name="tree" prop="tooltip-config" />.<ApiLink name="tree" prop="enterable" /> 设置是否允许鼠标进入提示框内，示例中通过开关动态切换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
