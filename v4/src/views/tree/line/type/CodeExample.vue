<template>
  <div>
    <CodeLight path="tree/line/type/Demo1">
      <template #tip>
        <!--线样式类型-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeLineType')">
          <div>通过配置 <ApiLink name="tree" prop="line-config" />.<ApiLink name="tree" prop="lineType" /> 来设置连接线的样式类型</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
