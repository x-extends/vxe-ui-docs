<template>
  <div>
    <CodeLight path="date-range-picker/datetime/clearable/Demo1">
      <template #tip>
        <!--可清除-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDatetimeClearable')">
          <div>通过 <ApiLink name="date-range-picker" prop="clearable" /> 开启可清除状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/datetime/clearable/Demo2">
      <template #tip>
        <!--清除按钮-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDatetimeClearableD21')">
          <div>清除按钮，通过 <ApiLink name="date-range-picker" prop="show-clear-button" /> 启用或关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
