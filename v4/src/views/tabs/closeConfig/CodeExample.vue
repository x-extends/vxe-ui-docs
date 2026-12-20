<template>
  <div>
    <CodeLight path="tabs/closeConfig/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="页签可关闭">
          <div>通过 <ApiLink name="tabs" prop="close-config" /> 设置关闭按钮配置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <!-- <CodeLight path="tabs/closeConfig/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="关闭逻辑控制">
          <div>关闭逻辑控制， <ApiLink name="tabs" prop="close-config" />.<ApiLink name="tabs" prop="before-method" /> 方法拦截该页签是否允许关闭，支持异步</div>
        </vxe-tip>
      </template>
    </CodeLight> -->

    <CodeLight path="tabs/closeConfig/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="显示逻辑控制">
          <div>显示逻辑控制， <ApiLink name="tabs" prop="close-config" />.<ApiLink name="tabs" prop="visible-method" /> 方法判断该页签是否显示关闭按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
