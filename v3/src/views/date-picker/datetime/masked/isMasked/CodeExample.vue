<template>
  <div>
    <CodeLight path="date-picker/datetime/masked/isMasked/Demo1">
      <template #tip>
        <!--掩码输入-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDatetimeMaskedIsMasked')">
          <div>通过 <ApiLink name="date-picker" prop="masked-config" />.<ApiLink name="date-picker" prop="isMasked" /> 来启用掩码输入，也可以全局设置 <ApiLink name="date-picker" prop="masked-config" />.<ApiLink name="date-picker" prop="enabled" /> 来启用</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | 0-9 | 数字键输入 |
            | Enter | 按回车确认输入 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/datetime/masked/isMasked/Demo2">
      <template #tip>
        <!--关闭日期面板-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerDatetimeMaskedIsMaskedD21')">
          <div>还可以通过 <ApiLink name="date-picker" prop="popup-config" />.<ApiLink name="date-picker" prop="enabled" /> 来关闭日期面板，也可以全局设置启用和关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
