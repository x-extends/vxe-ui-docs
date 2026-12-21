<template>
  <div>
    <CodeLight path="calendar/date/Demo1">
      <template #tip>
        <!--日期视图-->
        <vxe-tip status="primary" :title="$t('app.compMenu.calendarDate')">
          <div>演示 <ApiLink name="calendar" /> 的日期视图</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
