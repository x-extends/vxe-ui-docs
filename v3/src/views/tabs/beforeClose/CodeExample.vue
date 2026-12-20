<template>
  <div>
    <CodeLight path="tabs/beforeClose/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="关闭逻辑控制">
          <div>关闭逻辑控制， <ApiLink name="tabs" prop="close-config" />.<ApiLink name="tabs" prop="before-method" /> 方法拦截该页签是否允许关闭</div>
        </vxe-tip>
        <vxe-tip status="success" title="支持同步或异步">
          <div>演示 <ApiLink name="tabs" /> 的支持同步或异步</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/beforeClose/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="卡片风格的页签">
          <div>演示 <ApiLink name="tabs" /> 的卡片风格的页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/beforeClose/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="卡片风格">
          <div>带有边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/beforeClose/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="圆角边框背景">
          <div>带有圆角边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
