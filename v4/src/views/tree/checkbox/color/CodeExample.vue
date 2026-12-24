<template>
  <div>
    <CodeLight path="tree/checkbox/color/Demo1">
      <template #tip>
        <!--自定义节点字体颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeCheckboxColor')">
          <div>通过 <ApiLink name="tree" prop="checkbox-config" />.<ApiLink name="tree" prop="nodeStyle" />.<ApiLink name="tree" prop="checkedColor" /> 和 <ApiLink name="tree" prop="checkbox-config" />.<ApiLink name="tree" prop="nodeStyle" />.<ApiLink name="tree" prop="indeterminateColor" /> 设置节点半选和选中的节点的字体颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/checkbox/color/Demo2">
      <template #tip>
        <!--CSS 变量-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeCheckboxColorD21')">
          <div>通过 css 变量设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
