<template>
  <div>
    <CodeLight path="table-select/scroll/horizontal/Demo1">
      <template #tip>
        <!--横向虚拟滚动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectScrollHorizontal')">
          <div>通过 <ApiLink name="table-select" prop="grid-config" />.virtual-x-config.enabled 与 <ApiLink name="table-select" prop="grid-config" />.virtual-x-config.gt 组合开启，其中 enabled 为总开关，gt 是指当总列数大于指定列数时自动开启。</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableSelectScrollHorizontalD12')">
          <div>虚拟滚动必须设置容器宽高 <ApiLink name="table-select" prop="popup-config" />.width 和 <ApiLink name="table-select" prop="popup-config" />.height</div>
        </vxe-tip>
        <!--虚拟滚动默认是开启的-->
        <vxe-tip status="success" :title="$t('app.compTips.tableSelectScrollHorizontalD13')">
          <div>演示 <ApiLink name="table-select" /> 的虚拟滚动默认是开启的</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
