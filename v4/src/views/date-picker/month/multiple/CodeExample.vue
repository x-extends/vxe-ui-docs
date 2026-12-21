<template>
  <div>
    <CodeLight path="date-picker/month/multiple/Demo1">
      <template #tip>
        <!--多选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerMonthMultiple')">
          <div>演示 <ApiLink name="date-picker" /> 的多选</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/month/multiple/Demo2">
      <template #tip>
        <!--限制选择数量-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerMonthMultipleD21')">
          <div>通过 <ApiLink name="date-picker" prop="limit-count" /> 限制选择数量</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
