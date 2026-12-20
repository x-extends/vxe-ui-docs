<template>
  <div>
    <CodeLight path="table-select/scroll/vertical/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="纵向虚拟滚动">
          <div>通过 <ApiLink name="table-select" prop="grid-config" />.virtual-y-config.enabled 与 <ApiLink name="table-select" prop="grid-config" />.virtual-y-config.gt 组合开启，其中 enabled 为总开关，gt 是指当总行数大于指定行数时自动开启。</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>虚拟滚动必须设置容器宽高 <ApiLink name="table-select" prop="popup-config" />.width 和 <ApiLink name="table-select" prop="popup-config" />.height</div>
        </vxe-tip>
        <vxe-tip status="success" title="虚拟滚动默认是开启的">
          <div>演示 <ApiLink name="table-select" /> 的虚拟滚动默认是开启的</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
