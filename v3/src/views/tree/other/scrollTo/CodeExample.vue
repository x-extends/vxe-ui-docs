<template>
  <div>
    <CodeLight path="tree/other/scrollTo/Demo1">
      <template #tip>
        <!--滚动到节点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeOtherScrollTo')">
          <div>通过调用 <ApiLink name="tree" prop="scrollToNodeId" /> 方法滚动到对应的节点。该功能对于很多场景都非常有用，调用定位可以使节点始终保持在可视区内</div>
          <div>示例中通过 <ApiLink name="tree" prop="height" /> 设置固定高度，点击按钮实现定位到对应节点</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/other/scrollTo/Demo2">
      <template #tip>
        <!--虚拟滚动-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeOtherScrollToD21')">
          <div>启用 <ApiLink name="tree" prop="virtual-y-config" />.<ApiLink name="tree" prop="enabled" /> 虚拟滚动后，同样可以通过调用 <ApiLink name="tree" prop="scrollToNodeId" /> 方法定位到对应的节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
