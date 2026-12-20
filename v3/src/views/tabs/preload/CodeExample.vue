<template>
  <div>
    <CodeLight path="tabs/preload/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="实现页签的预加载">
          <div>默认只加载激活后的的页签，可以通过设置 <ApiLink name="tab-pane" prop="preload" /> 指定额外加载的页签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
