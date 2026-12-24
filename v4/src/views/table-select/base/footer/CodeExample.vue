<template>
  <div>
    <CodeLight path="table-select/base/footer/Demo1">
      <template #tip>
        <!--表尾数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectBaseFooter')">
          <div>通过设置 <ApiLink name="table-select" prop="grid-config" />.showFooter 和 <ApiLink name="table-select" prop="grid-config" />.footerData 加载表尾数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
