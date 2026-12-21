<template>
  <div>
    <CodeLight path="calendar/menu/visibleMethod/Demo1">
      <template #tip>
        <!--权限控制-->
        <vxe-tip status="primary" :title="$t('app.compMenu.calendarMenuVisibleMethod')">
          <div>通过 <ApiLink name="calendar" prop="menu-config" />.<ApiLink name="calendar" prop="visibleMethod" /> | <ApiLink name="calendar" prop="visible" /> | <ApiLink name="calendar" prop="disabled" /> 属性来控制菜单选项的操作权限，可以精确到每一个日期的显示隐藏与禁用控制</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
