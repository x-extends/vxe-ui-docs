<template>
  <div>
    <CodeLight path="date-picker/month/masked/format/Demo1">
      <template #tip>
        <!--掩码格式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerMonthMaskedFormat')">
          <div>通过 <ApiLink name="date-picker" prop="label-format" /> 设置自定义显示的格式，会自动识别掩码格式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/month/masked/format/Demo2">
      <template #tip>
        <!--关闭日期面板-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerMonthMaskedFormatD21')">
          <div>还可以通过 <ApiLink name="date-picker" prop="popup-config" />.<ApiLink name="date-picker" prop="enabled" /> 来关闭日期面板，也可以全局设置启用和关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
