<template>
  <div>
    <CodeLight path="gantt/rowGroup/basic/Demo1">
      <template #tip>
        <!--行分组-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowGroupBasic')">
          <div>通过配置 <ApiLink name="gantt" prop="aggregate-config" />.<ApiLink name="gantt" prop="groupFields" /> 指定分组字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
