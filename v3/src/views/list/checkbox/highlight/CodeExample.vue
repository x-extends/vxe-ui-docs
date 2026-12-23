<template>
  <div>
    <CodeLight path="list/checkbox/highlight/Demo1">
      <template #tip>
        <!--高亮选择行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listCheckboxHighlight')">
          <div>开启 <ApiLink name="list" prop="checkbox-config" />.<ApiLink name="list" prop="highlight" /> 后，选中的行会高亮显示，便于识别选中的行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
