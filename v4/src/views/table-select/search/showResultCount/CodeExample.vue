<template>
  <div>
    <CodeLight path="table-select/search/showResultCount/Demo1">
      <template #tip>
        <!--显示结果统计-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectSearchShowResultCount')">
          <div>通过设置 <ApiLink name="table-select" prop="filter-config" />.<ApiLink name="table-select" prop="showResultCount" /> 显示过滤结果的数量</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
