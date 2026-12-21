<template>
  <div>
    <CodeLight path="calendar/menu/icon/Demo1">
      <template #tip>
        <!--前缀与后缀-->
        <vxe-tip status="primary" :title="$t('app.compMenu.calendarMenuIcon')">
          <div>通过 <ApiLink name="calendar" prop="menu-config" />.<ApiLink name="calendar" prop="options" />.<ApiLink name="calendar" prop="prefixIcon" /> | <ApiLink name="calendar" prop="suffixIcon" /> 来配置前缀与后缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
