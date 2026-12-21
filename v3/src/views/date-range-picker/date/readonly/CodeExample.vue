<template>
  <div>
    <CodeLight path="date-range-picker/date/readonly/Demo1">
      <template #tip>
        <!--查看模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDateReadonly')">
          <div>通过设置 <ApiLink name="date-range-picker" prop="readonly" /> 设置为查看模式，显示为文本</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
