<template>
  <div>
    <CodeLight path="date-picker/time/clearable/Demo1">
      <template #tip>
        <!--可清除-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerTimeClearable')">
          <div>通过 <ApiLink name="date-picker" prop="clearable" /> 开启可清除状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/time/clearable/Demo2">
      <template #tip>
        <!--清除按钮-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerTimeClearableD21')">
          <div>清除按钮，通过 <ApiLink name="date-picker" prop="show-clear-button" /> 启用或关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
