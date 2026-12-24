<template>
  <div>
    <CodeLight path="tree/scroll/line/Demo1">
      <template #tip>
        <!--连接线-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeScrollLine')">
          <div>节点连接线支持虚拟滚动，通过 <ApiLink name="tree" prop="show-line" /> 显示节点连接线。示例中开启了虚拟滚动 <ApiLink name="tree" prop="virtual-y-config" />.<ApiLink name="tree" prop="enabled" />，并通过按钮调用 <ApiLink name="tree" prop="setAllExpandNode" /> 展开或关闭所有节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
