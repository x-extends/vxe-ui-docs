<template>
  <div>
    <CodeLight path="tree/sort/defaultSort/Demo1">
      <template #tip>
        <!--排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSortDefaultSort')">
          <div>通过 <ApiLink name="tree" prop="sort-config" />.<ApiLink name="tree" prop="defaultSort" /> 来配置默认排序，示例中默认按 title 升序，通过按钮动态切换升序与倒序</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.treeSortDefaultSortD12')">
          <div>排序功能仅支持 <ApiLink name="tree" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
