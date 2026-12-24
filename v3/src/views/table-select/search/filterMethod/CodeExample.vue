<template>
  <div>
    <CodeLight path="table-select/search/filterMethod/Demo1">
      <template #tip>
        <!--自定义过滤方法-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectSearchFilterMethod')">
          <div>通过设置 <ApiLink name="table-select" prop="filter-config" />.<ApiLink name="table-select" prop="filterMethod" /> 自定义过滤方法来重写匹配逻辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
