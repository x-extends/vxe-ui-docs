<template>
  <div>
    <CodeLight path="tree/scroll/loadData/Demo1">
      <template #tip>
        <!--函数式加载-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeScrollLoadData')">
          <div>当数据量达到上万时，通过数据双向绑定将会影响性能，可以通过调用 <ApiLink name="tree" prop="reloadData" /> 来加载数据，示例中通过按钮调用 <ApiLink name="tree" prop="setAllExpandNode" /> 展开或关闭所有节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
