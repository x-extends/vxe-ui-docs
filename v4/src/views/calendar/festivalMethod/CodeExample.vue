<template>
  <div>
    <CodeLight path="calendar/festivalMethod/Demo1">
      <template #tip>
        <!--显示节假日-->
        <vxe-tip status="primary" :title="$t('app.compMenu.calendarFestivalMethod')">
          <div>通过 <ApiLink name="calendar" prop="festival-method" /> 设置显示节假日</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="calendar/festivalMethod/Demo2">
      <template #tip>
        <!--显示小圆点-->
        <vxe-tip status="primary" :title="$t('app.compTips.calendarFestivalMethodD21')">
          <div>通过 <ApiLink name="calendar" prop="festival-method" /> 设置显示小圆点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
