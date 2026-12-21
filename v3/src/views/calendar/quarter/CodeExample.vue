<template>
  <div>
    <CodeLight path="calendar/quarter/Demo1">
      <template #tip>
        <!--季度图-->
        <vxe-tip status="primary" :title="$t('app.compMenu.calendarQuarter')">
          <div>通过 <ApiLink name="calendar" prop="type" /> 设置为季度视图</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
