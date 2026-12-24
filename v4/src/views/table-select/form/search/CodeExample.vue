<template>
  <div>
    <CodeLight path="table-select/form/search/Demo1">
      <template #tip>
        <!--查询表单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectFormSearch')">
          <div>通过表格配置项 <ApiLink name="table-select" prop="grid-config" />.<ApiLink name="grid" prop="form-config" /> 设置。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
