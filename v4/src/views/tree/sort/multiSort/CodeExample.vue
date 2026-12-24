<template>
  <div>
    <CodeLight path="tree/sort/multiSort/Demo1">
      <template #tip>
        <!--多字段排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSortMultiSort')">
          <div>通过 <ApiLink name="tree" prop="sort-config" />.<ApiLink name="tree" prop="defaultSort" /> 支持配置多个字段进行组合排序，示例中通过按钮切换两组排序配置</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.treeSortMultiSortD12')">
          <div>排序功能仅支持 <ApiLink name="tree" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
