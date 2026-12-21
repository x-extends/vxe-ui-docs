<template>
  <div>
    <CodeLight path="calendar/menu/visible/Demo1">
      <template #tip>
        <!--是否显示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.calendarMenuVisible')">
          <div>通过 <ApiLink name="calendar" prop="menu-config" />.<ApiLink name="calendar" prop="options" />.<ApiLink name="calendar" prop="visible" /> 来配置是否显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
