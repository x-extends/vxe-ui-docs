<template>
  <div>
    <CodeLight path="table-select/proxy/query/Demo1">
      <template #tip>
        <!--查询接口-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectProxyQuery')">
          <div>只需要配置好数据源即可；非常简单就可以渲染一个下拉表格。</div>
          <div>通过 <ApiLink name="table-select" prop="grid-config" />.<ApiLink name="table-select" prop="proxy-config" />.<ApiLink name="table-select" prop="ajax" />.query 配置查询接口</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
