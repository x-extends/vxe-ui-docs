<template>
  <div>
    <CodeLight path="list/radio/highlight/Demo1">
      <template #tip>
        <!--高亮选择行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listRadioHighlight')">
          <div>开启 <ApiLink name="list" prop="radio-config" />.<ApiLink name="list" prop="highlight" /> 后，当前选中的行会高亮显示，便于识别选中的行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
