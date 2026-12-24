<template>
  <div>
    <CodeLight path="gantt/proxy/toolbarDelete/Demo1">
      <template #tip>
        <!--工具栏 - 删除已选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttProxyToolbarDelete')">
          <div>通过 <ApiLink name="gantt" prop="proxy-config" />.<ApiLink name="gantt" prop="ajax" />.delete 配置删除接口</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.ganttProxyToolbarDeleteD12')">
          <div>内置功能 code：delete（删除选中）</div>
        </vxe-tip>
        <!--重要提示-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttProxyToolbarDeleteD13')">
          <div>当点击删除按钮时。如果已选有数据则会自动触发调用 <ApiLink name="gantt" prop="ajax" />.delete 方法，调用成功之后会执行 query 操作，刷新当前列表。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
