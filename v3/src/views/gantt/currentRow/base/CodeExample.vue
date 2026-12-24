<template>
  <div>
    <CodeLight path="gantt/currentRow/base/Demo1">
      <template #tip>
        <!--当前行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCurrentRowBase')">
          <div>通过设置 <ApiLink name="gantt" prop="row-config" />.<ApiLink name="gantt" prop="isCurrent" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
