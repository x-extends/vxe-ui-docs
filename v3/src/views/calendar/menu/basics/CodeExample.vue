<template>
  <div>
    <CodeLight path="calendar/menu/basics/Demo1">
      <template #tip>
        <!--配置菜单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.calendarMenuBasics')">
          <div>通过 <ApiLink name="calendar" prop="menu-config" />.<ApiLink name="calendar" prop="options" /> 来配置右键菜单</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
