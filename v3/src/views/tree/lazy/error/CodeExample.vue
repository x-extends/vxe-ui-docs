<template>
  <div>
    <CodeLight path="tree/lazy/error/Demo1">
      <template #tip>
        <!--加载失败-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeLazyError')">
          <div>当调用 <ApiLink name="tree" prop="load-method" /> 加载子节点失败时，可以继续点击重新加载</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
