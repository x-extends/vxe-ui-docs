<template>
  <div>
    <CodeLight path="list/current/currentMethod/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listCurrentCurrentMethod')">
          <div>通过 <ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="currentMethod" /> 自定义行是否允许成为当前行，示例中只有主键为 10004、10005 的行允许被选中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
