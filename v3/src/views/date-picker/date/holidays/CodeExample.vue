<template>
  <div>
    <CodeLight path="date-picker/date/holidays/Demo1">
      <template #tip>
        <!--农历及节假日-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDateHolidays')">
          <div>可以很简单的实现农历节日以及对应时间的节假日信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
