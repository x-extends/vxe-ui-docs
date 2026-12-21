<template>
  <div>
    <CodeLight path="calendar/menu/disabled/Demo1">
      <template #tip>
        <!--是否禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.calendarMenuDisabled')">
          <div>通过 <ApiLink name="calendar" prop="menu-config" />.<ApiLink name="calendar" prop="options" />.<ApiLink name="calendar" prop="disabled" /> 来配置是否禁用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
