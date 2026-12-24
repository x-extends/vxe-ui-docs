<template>
  <div>
    <CodeLight path="tree/lazy/showLine/Demo1">
      <template #tip>
        <!--显示连接线-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeLazyShowLine')">
          <div>通过 <ApiLink name="tree" prop="show-line" /> 开启连接线显示，示例中懒加载树展开子节点后同样会显示连接线</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
