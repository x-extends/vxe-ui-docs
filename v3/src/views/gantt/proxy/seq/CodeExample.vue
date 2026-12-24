<template>
  <div>
    <CodeLight path="gantt/proxy/seq/Demo1">
      <template #tip>
        <!--集成分页序号-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttProxySeq')">
          <div>代理分页序号，如果希望序号跟随分页而变化，可以通过 <ApiLink name="gantt" prop="proxy-config" />.<ApiLink name="gantt" prop="seq" /> 启用分页序号。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
