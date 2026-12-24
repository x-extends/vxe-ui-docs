<template>
  <div>
    <CodeLight path="tree/search/light/Demo1" preview-path="/resource/docsImg/tree_search_light.gif">
      <template #tip>
        <!--实现关键字高亮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSearchLight')">
          <div>示例通过 XEUtils.searchTree 搜索节点，并将匹配的关键字替换为高亮标签，再结合树的 title 插槽渲染</div>
          <div>设置 <ApiLink name="tree" prop="children-field" /> 为 childList 来映射搜索结果的子节点</div>
          <div>搜索后通过 <ApiLink name="tree" prop="setAllExpandNode" /> 展开所有节点，清除搜索后收起所有节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
