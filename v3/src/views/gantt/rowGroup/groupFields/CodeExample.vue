<template>
  <div>
    <CodeLight path="gantt/rowGroup/groupFields/Demo1">
      <template #tip>
        <!--按多字段分组-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowGroupGroupFields')">
          <div>通过配置 <ApiLink name="gantt" prop="aggregate-config" />.<ApiLink name="gantt" prop="groupFields" /> 指定按多个字段分组</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
