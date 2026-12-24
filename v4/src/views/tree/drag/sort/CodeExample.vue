<template>
  <div>
    <CodeLight path="tree/drag/sort/Demo1">
      <template #tip>
        <!--拖拽调整节点顺序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeDragSort')">
          <div>通过 <ApiLink name="tree" prop="drag" /> 启用行拖拽排序功能</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.treeDragSortD12')">
          <div>拖拽功能仅支持 <ApiLink name="tree" prop="transform" /> 模式</div>
          <div>拖拽排序树的数据是不会改变数据源的，如果需要改变数据可以放弃内置拖拽功能自行去实现排序功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
