<template>
  <div>
    <CodeLight path="print/base/table/Demo1">
      <template #tip>
        <!--打印表格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.printBaseTable')">
          <div>演示 <ApiLink name="table" /> 的打印表格</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
