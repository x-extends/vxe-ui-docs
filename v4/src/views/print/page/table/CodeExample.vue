<template>
  <div>
    <CodeLight path="print/page/table/Demo1">
      <template #tip>
        <!--分页打印表格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.printPageTable')">
          <div>需要算好每一页的数量，然后按页分割</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="print/page/table/Demo2">
      <template #tip>
        <!--只在第一页显示表头-->
        <vxe-tip status="primary" :title="$t('app.compTips.printPageTableD21')">
          <div>演示 <ApiLink name="table" /> 的只在第一页显示表头</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
