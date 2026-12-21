<template>
  <div>
    <CodeLight path="cascader/search/filterMethod/Demo1">
      <template #tip>
        <!--自定义过滤方法-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cascaderSearchFilterMethod')">
          <div>通过 <ApiLink name="cascader" prop="filter-config" />.<ApiLink name="cascader" prop="filterMethod" /> 自定义过滤方法来重写匹配逻辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
