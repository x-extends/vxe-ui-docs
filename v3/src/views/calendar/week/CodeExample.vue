<template>
  <div>
    <CodeLight path="calendar/week/Demo1">
      <template #tip>
        <!--周视图-->
        <vxe-tip status="primary" :title="$t('app.compMenu.calendarWeek')">
          <div>通过 <ApiLink name="calendar" prop="type" /> 设置为周视图</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
