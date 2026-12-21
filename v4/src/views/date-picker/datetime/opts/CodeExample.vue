<template>
  <div>
    <CodeLight path="date-picker/datetime/opts/Demo1">
      <template #tip>
        <!--自定义时间选项-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDatetimeOpts')">
          <div>通过 <ApiLink name="date-picker" prop="time-config" />.<ApiLink name="date-picker" prop="hours" /> 自定义小时选项列表</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/datetime/opts/Demo2">
      <template #tip>
        <!--自定义分钟选项-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerDatetimeOptsD21')">
          <div>通过 <ApiLink name="date-picker" prop="time-config" />.<ApiLink name="date-picker" prop="minutes" /> 自定义分钟选项列表</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/datetime/opts/Demo3">
      <template #tip>
        <!--自定义秒选项-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerDatetimeOptsD31')">
          <div>通过 <ApiLink name="date-picker" prop="time-config" />.<ApiLink name="date-picker" prop="seconds" /> 自定义秒选项列表</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/datetime/opts/Demo4">
      <template #tip>
        <!--完整示例-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerDatetimeOptsD41')">
          <div>演示 <ApiLink name="date-picker" /> 的完整示例</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
