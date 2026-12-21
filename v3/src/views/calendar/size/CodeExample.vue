<template>
  <div>
    <CodeLight path="calendar/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.calendarSize')">
          <div>通过 <ApiLink name="calendar" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
