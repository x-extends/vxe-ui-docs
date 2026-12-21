<template>
  <div>
    <CodeLight path="cascader/search/filterValue/Demo1">
      <template #tip>
        <!--过滤节点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cascaderSearchFilterValue')">
          <div>通过 <ApiLink name="cascader" prop="filterable" /> 就可以设置过滤功能</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.cascaderSearchFilterValueD12')">
          <div>过滤功能只支持 <ApiLink name="cascader" prop="tree-config" />.<ApiLink name="cascader" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="cascader/search/filterValue/Demo2">
      <template #tip>
        <!--多选-->
        <vxe-tip status="primary" :title="$t('app.compTips.cascaderSearchFilterValueD21')">
          <div>演示 <ApiLink name="cascader" /> 的多选</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
