<template>
  <div>
    <CodeLight path="table-select/base/loading/Demo1">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectBaseLoading')">
          <div>按钮加载中</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table-select/base/loading/Demo2">
      <template #tip>
        <!--表格加载中-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableSelectBaseLoadingD21')">
          <div>演示 <ApiLink name="table-select" /> 的表格加载中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
