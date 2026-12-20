<template>
  <div>
    <CodeLight path="tabs/template/header/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义面板头部模板">
          <div>通过自定义插槽实现面板头部模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/template/header/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="卡片风格的页签">
          <div>演示 <ApiLink name="tabs" /> 的卡片风格的页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/template/header/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="卡片风格">
          <div>带有边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/template/header/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="圆角边框背景">
          <div>带有圆角边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
