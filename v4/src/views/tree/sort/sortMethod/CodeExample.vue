<template>
  <div>
    <CodeLight path="tree/sort/sortMethod/Demo1">
      <template #tip>
        <!--自定义排序方法-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSortSortMethod')">
          <div>通过 <ApiLink name="tree" prop="sort-config" />.<ApiLink name="tree" prop="sortMethod" /> 来自定义实现排序方法，示例中使用 localeCompare 按 title 排序</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.treeSortSortMethodD12')">
          <div>排序功能仅支持 <ApiLink name="tree" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
