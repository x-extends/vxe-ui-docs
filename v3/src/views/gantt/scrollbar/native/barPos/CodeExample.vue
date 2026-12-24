<template>
  <div>
    <CodeLight path="gantt/scrollbar/native/barPos/Demo1">
      <template #tip>
        <!--滚动条位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScrollbarNativeBarPos')">
          <div>通过 <ApiLink name="gantt" prop="scrollbar-config" />.<ApiLink name="gantt" prop="xConfig" />.<ApiLink name="gantt" prop="position" /> 和 <ApiLink name="gantt" prop="scrollbar-config" />.<ApiLink name="gantt" prop="yConfig" />.<ApiLink name="gantt" prop="position" />  设置滚动条的位置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
