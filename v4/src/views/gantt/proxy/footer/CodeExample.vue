<template>
  <div>
    <CodeLight path="gantt/proxy/footer/Demo1">
      <template #tip>
        <!--集成表尾查询-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttProxyFooter')">
          <div>通过 <ApiLink name="gantt" prop="proxy-config" />.<ApiLink name="gantt" prop="ajax" />.queryFooter 配置查询表尾接口</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
