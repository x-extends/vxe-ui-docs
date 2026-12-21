<template>
  <div>
    <CodeLight path="calendar/month/Demo1">
      <template #tip>
        <!--月度图-->
        <vxe-tip status="primary" :title="$t('app.compMenu.calendarMonth')">
          <div>通过 <ApiLink name="calendar" prop="type" /> 设置为月视图</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
