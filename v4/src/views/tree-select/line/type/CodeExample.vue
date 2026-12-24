<template>
  <div>
    <CodeLight path="tree-select/line/type/Demo1">
      <template #tip>
        <!--线样式类型-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectLineType')">
          <div>通过配置 <ApiLink name="tree-select" prop="tree-config" />.<ApiLink name="tree-select" prop="line-config" />.<ApiLink name="tree-select" prop="lineType" /> 来设置连接线的样式类型</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
