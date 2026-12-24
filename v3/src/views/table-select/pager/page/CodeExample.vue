<template>
  <div>
    <CodeLight path="table-select/pager/page/Demo1">
      <template #tip>
        <!--分页单选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectPagerPage')">
          <div>通过表格配置项 <ApiLink name="table-select" prop="grid-config" />.<ApiLink name="grid" prop="pager-config" /> 设置。</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableSelectPagerPageD12')">
          <div>需要注意分页是无法回显的，当选择的数据未被加载时将无法显示，仅支持 <ApiLink name="table-select" prop="option-props" />.value 和 <ApiLink name="table-select" prop="option-props" />.label 相同时可以使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
