<template>
  <div>
    <CodeLight path="gantt/proxy/query/Demo1">
      <template #tip>
        <!--查询接口-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttProxyQuery')">
          <div>只需要配置好数据源即可；非常简单就可以渲染一个表格，从每个页面重复写冗余的代码中解放出来。</div>
          <div>通过 <ApiLink name="gantt" prop="proxy-config" />.<ApiLink name="gantt" prop="ajax" />.query 配置查询接口</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/proxy/query/Demo2">
      <template #tip>
        <!--同时加载表尾数据-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttProxyQueryD21')">
          <div>列表查询的同时加载表尾数据，接口响应中通过 <code>footerData</code> 字段返回表尾数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
