<template>
  <div>
    <CodeLight path="date-range-picker/datetime/opts/Demo1">
      <template #tip>
        <!--自定义时间选项-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDatetimeOpts')">
          <div>通过 <ApiLink name="date-range-picker" prop="time-config" />.<ApiLink name="date-range-picker" prop="hours" /> 自定义小时选项列表</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/datetime/opts/Demo2">
      <template #tip>
        <!--自定义分钟选项-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDatetimeOptsD21')">
          <div>通过 <ApiLink name="date-range-picker" prop="time-config" />.<ApiLink name="date-range-picker" prop="minutes" /> 自定义分钟选项列表</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/datetime/opts/Demo3">
      <template #tip>
        <!--自定义秒选项-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDatetimeOptsD31')">
          <div>通过 <ApiLink name="date-range-picker" prop="time-config" />.<ApiLink name="date-range-picker" prop="seconds" /> 自定义秒选项列表</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/datetime/opts/Demo4">
      <template #tip>
        <!--完整示例-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDatetimeOptsD41')">
          <div>演示 <ApiLink name="date-range-picker" /> 的完整示例</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
