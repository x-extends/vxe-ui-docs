<template>
  <div>
    <CodeLight path="date-range-picker/datetime/linkedPanels/Demo1">
      <template #tip>
        <!--日期面板联动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDatetimeLinkedPanels')">
          <div>通过设置 <ApiLink name="date-range-picker" prop="linked-panels" /> 在两个日期面板之间的联动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
