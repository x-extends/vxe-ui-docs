<template>
  <div>
    <CodeLight path="date-picker/time/opts/Demo1">
      <template #tip>
        <!--自定义时间选项-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerTimeOpts')">
          <div>通过 <ApiLink name="date-picker" prop="time-config" />.<ApiLink name="date-picker" prop="hours" /> 自定义小时选项列表</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/time/opts/Demo2">
      <template #tip>
        <!--自定义分钟选项-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerTimeOptsD21')">
          <div>通过 <ApiLink name="date-picker" prop="time-config" />.<ApiLink name="date-picker" prop="minutes" /> 自定义分钟选项列表</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/time/opts/Demo3">
      <template #tip>
        <!--自定义秒选项-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerTimeOptsD31')">
          <div>通过 <ApiLink name="date-picker" prop="time-config" />.<ApiLink name="date-picker" prop="seconds" /> 自定义秒选项列表</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/time/opts/Demo4">
      <template #tip>
        <!--完整示例-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerTimeOptsD41')">
          <div>演示 <ApiLink name="date-picker" /> 的完整示例</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
