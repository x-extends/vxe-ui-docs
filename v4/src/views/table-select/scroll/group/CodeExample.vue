<template>
  <div>
    <CodeLight path="table-select/scroll/group/Demo1">
      <template #tip>
        <!--使用分组表头-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectScrollGroup')">
          <div>纵向虚拟滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table-select/scroll/group/Demo2">
      <template #tip>
        <!--横向虚拟滚动-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableSelectScrollGroupD21')">
          <div>演示 <ApiLink name="table-select" /> 的横向虚拟滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
