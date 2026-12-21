<template>
  <div>
    <CodeLight path="date-picker/datetime/valueFormat/Demo1">
      <template #tip>
        <!--自定义格式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDatetimeValueFormat')">
          <div>显示时分，通过 <ApiLink name="date-picker" prop="value-format" />、<ApiLink name="date-picker" prop="label-format" /> 指定格式化</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/datetime/valueFormat/Demo2">
      <template #tip>
        <!--只显示小时-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerDatetimeValueFormatD21')">
          <div>通过 <ApiLink name="date-picker" prop="value-format" /> 设置值格式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/datetime/valueFormat/Demo3">
      <template #tip>
        <!--显示格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerDatetimeValueFormatD31')">
          <div>通过 <ApiLink name="date-picker" prop="time-format" /> 指定格式化，只改变显示值，不改变绑定值类型</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
