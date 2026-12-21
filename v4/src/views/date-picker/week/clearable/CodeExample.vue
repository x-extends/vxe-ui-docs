<template>
  <div>
    <CodeLight path="date-picker/week/clearable/Demo1">
      <template #tip>
        <!--可清除-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerWeekClearable')">
          <div>通过 <ApiLink name="date-picker" prop="clearable" /> 开启可清除状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/week/clearable/Demo2">
      <template #tip>
        <!--清除按钮-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerWeekClearableD21')">
          <div>清除按钮，通过 <ApiLink name="date-picker" prop="show-clear-button" /> 启用或关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
