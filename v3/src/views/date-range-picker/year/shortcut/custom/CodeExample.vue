<template>
  <div>
    <CodeLight path="date-range-picker/year/shortcut/custom/Demo1">
      <template #tip>
        <!--自定义快捷按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerYearShortcutCustom')">
          <div>通过 <ApiLink name="date-range-picker" prop="shortcut-config" />.<ApiLink name="date-range-picker" prop="clickMethod" /> 自定义处理方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
