<template>
  <div>
    <CodeLight path="tree/current/base/Demo1">
      <template #tip>
        <!--当前节点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeCurrentBase')">
          <div>通过 <ApiLink name="tree" prop="node-config" />.<ApiLink name="tree" prop="isCurrent" /> 开启当前节点功能，通过 <ApiLink name="tree" prop="node-config" />.<ApiLink name="tree" prop="isHover" /> 开启节点悬停时的高亮效果</div>
          <div>示例中通过按钮分别调用 <ApiLink name="tree" prop="setCurrentNodeId" />、<ApiLink name="tree" prop="clearCurrentNode" />、<ApiLink name="tree" prop="getCurrentNodeId" /> 方法，实现选中节点 4、取消选中、获取当前选中的节点主键</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
