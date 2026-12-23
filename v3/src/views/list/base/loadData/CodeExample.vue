<template>
  <div>
    <CodeLight path="list/base/loadData/Demo1">
      <template #tip>
        <!--加载数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listBaseLoadData')">
          <div>数据是双向同步的，修改 <ApiLink name="list" prop="data" /> 就可以自动刷新</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="list/base/loadData/Demo2">
      <template #tip>
        <!--加载数据-->
        <vxe-tip status="primary" :title="$t('app.compTips.listBaseLoadDataD21')">
          <div>除了修改 <ApiLink name="list" prop="data" /> 之外，还可以通过调用 <ApiLink name="list" prop="loadData" /><ApiLink name="list" prop="reloadData" /> 方法刷新数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
