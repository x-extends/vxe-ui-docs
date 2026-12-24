<template>
  <div>
    <CodeLight path="tree/scroll/scrollTo/Demo1">
      <template #tip>
        <!--滚动到指定位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeScrollScrollTo')">
          <div>可以通过 <ApiLink name="tree" prop="scrollToNodeId" /> 将滚动条滚动到指定的节点，如果该节点未展开，则会自动展开，示例中通过按钮定位到指定节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
