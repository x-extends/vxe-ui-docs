<template>
  <div>
    <CodeLight path="calendar/height/Demo1">
      <template #tip>
        <!--高度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.calendarHeight')">
          <div>通过 <ApiLink name="calendar" prop="width" />、<ApiLink name="calendar" prop="height" /> 设置日历的宽度和高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
