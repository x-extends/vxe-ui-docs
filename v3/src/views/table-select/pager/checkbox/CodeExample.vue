<template>
  <div>
    <CodeLight path="table-select/pager/checkbox/Demo1">
      <template #tip>
        <!--分页多选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectPagerCheckbox')">
          <div>多选的使用用</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableSelectPagerCheckboxD12')">
          <div>需要注意分页是无法回显的，当选择的数据未被加载时将无法显示，仅支持 <ApiLink name="table-select" prop="option-props" />.value 和 <ApiLink name="table-select" prop="option-props" />.label 相同时可以使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
