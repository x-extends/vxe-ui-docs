<template>
  <div>
    <CodeLight path="date-picker/week/selectDay/Demo1">
      <template #tip>
        <!--自定义返回值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerWeekSelectDay')">
          <div>默认返回周一，设置 <ApiLink name="date-picker" prop="select-day" /> 来自定义返回日期</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
