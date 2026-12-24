<template>
  <div>
    <CodeLight path="gantt/filter/floating/position/Demo1">
      <template #tip>
        <!--显示位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFilterFloatingPosition')">
          <div>通过 <ApiLink name="gantt" prop="floating-filter-config" />.<ApiLink name="gantt" prop="position" /> 来设置显示位置，支持显示表头的上方或下方</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
