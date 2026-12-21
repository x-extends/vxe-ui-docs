<template>
  <div>
    <CodeLight path="date-range-picker/quarter/shortcut/position/Demo1">
      <template #tip>
        <!--显示位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerQuarterShortcutPosition')">
          <div>通过 <ApiLink name="date-range-picker" prop="shortcut-config" />.<ApiLink name="date-range-picker" prop="position" /> 设置快捷按钮位置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
