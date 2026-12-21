<template>
  <div>
    <CodeLight path="date-picker/quarter/shortcut/position/Demo1">
      <template #tip>
        <!--显示位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerQuarterShortcutPosition')">
          <div>通过 <ApiLink name="date-picker" prop="shortcut-config" />.<ApiLink name="date-picker" prop="position" /> 设置快捷按钮位置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
