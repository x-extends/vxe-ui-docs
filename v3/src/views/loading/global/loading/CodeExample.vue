<template>
  <div>
    <CodeLight path="loading/global/loading/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="全屏加载中">
          <div>演示 <ApiLink name="loading" /> 的全屏加载中</div>
        </vxe-tip>
        <vxe-tip status="success" title="调用方式">
          <div>打开加载中：VxeUI.loading.open({})</div>
          <div>关闭加载中：VxeUI.loading.close()</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
