<template>
  <div>
    <CodeLight path="table-select/remote/autoLoad/Demo1">
      <template #tip>
        <!--自动加载-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectRemoteAutoLoad')">
          <div>通过设置 <ApiLink name="table-select" prop="filterable" /> 和 <ApiLink name="table-select" prop="remote" /> 和 <ApiLink name="table-select" prop="remote-config" />.<ApiLink name="table-select" prop="queryMethod" /> 配置从服务端自动加载数据源</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableSelectRemoteAutoLoadD12')">
          <div>需要注意远程搜索是无法回显的，当选择的数据未被加载时将无法显示，仅支持 <ApiLink name="table-select" prop="option-props" />.value 和 <ApiLink name="table-select" prop="option-props" />.label 相同时可以使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
