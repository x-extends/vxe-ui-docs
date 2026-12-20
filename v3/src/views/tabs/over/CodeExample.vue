<template>
  <div>
    <CodeLight path="tabs/over/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="当页签超出宽度是，会自动显示左右滚动箭头">
          <div>通过 <ApiLink name="tabs" prop="width" /> 设置宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/over/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="卡片风格的页签">
          <div>演示 <ApiLink name="tabs" /> 的卡片风格的页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/over/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="卡片风格">
          <div>带有边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/over/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="圆角边框背景">
          <div>带有圆角边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
