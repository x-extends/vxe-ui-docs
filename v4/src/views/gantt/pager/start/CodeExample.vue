<template>
  <div>
    <CodeLight path="gantt/pager/start/Demo1">
      <template #tip>
        <!--自定义序号-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttPagerStart')">
          <div>通过设置 <ApiLink name="gantt" prop="seq-config" />.<ApiLink name="gantt" prop="seqMethod" /> 自定义序号</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
