<template>
  <div>
    <CodeLight path="list/checkbox/trigger/Demo1">
      <template #tip>
        <!--触发方法-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listCheckboxTrigger')">
          <div>设置 <ApiLink name="list" prop="checkbox-config" />.<ApiLink name="list" prop="trigger" /> 为 row 后，点击整行即可选中该行，无需精确点击复选框，示例中同时开启了 <ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="isHover" /> 便于区分悬浮的行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
