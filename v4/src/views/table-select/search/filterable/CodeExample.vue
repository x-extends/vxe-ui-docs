<template>
  <div>
    <CodeLight path="table-select/search/filterable/Demo1">
      <template #tip>
        <!--过滤数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectSearchFilterable')">
          <div>通过设置 <ApiLink name="table-select" prop="filterable" /> 就可以设置过滤功能，自动对配置 <ApiLink name="table-select" prop="options" /> 的数据源进行过滤</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
