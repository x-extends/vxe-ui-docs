<template>
  <div>
    <CodeLight path="select/config/remote/Demo1">
      <template #tip>
        <!--远程搜索-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigRemote')">
          <div>启用 <ApiLink name="select" prop="remote" /> 和 <ApiLink name="select" prop="filterable" /> 配合 <ApiLink name="select" prop="remote-config" />.<ApiLink name="select" prop="queryMethod" /> 自定义调用后端接口处理方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
