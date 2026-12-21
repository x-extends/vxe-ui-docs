<template>
  <div>
    <CodeLight path="calendar/year/Demo1">
      <template #tip>
        <!--年度视图-->
        <vxe-tip status="primary" :title="$t('app.compMenu.calendarYear')">
          <div>通过 <ApiLink name="calendar" prop="type" /> 设置为年视图</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
