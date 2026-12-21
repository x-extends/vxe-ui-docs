<template>
  <div>
    <CodeLight path="calendar/events/Demo1">
      <template #tip>
        <!--事件监听-->
        <vxe-tip status="primary" :title="$t('app.compMenu.calendarFestivalEvents')">
          <div>选择日期会触发 <ApiLink name="calendar" prop="change" /> 事件，切换视图会触发 <ApiLink name="calendar" prop="view-change" /> 事件，示例中会打印到控制台</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
