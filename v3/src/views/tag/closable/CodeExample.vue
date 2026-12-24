<template>
  <div>
    <CodeLight path="tag/closable/Demo1">
      <template #tip>
        <!--可关闭-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tagClosable')">
          <div>参数 <ApiLink name="tag" prop="visible" /> 支持双向绑定</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tag/closable/Demo2">
      <template #tip>
        <!--自定义关闭图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.tagClosableD21')">
          <div>参数 <ApiLink name="tag" prop="closeIcon" /> 设置关闭图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tag/closable/Demo3">
      <template #tip>
        <!--关闭事件-->
        <vxe-tip status="primary" :title="$t('app.compTips.tagClosableD31')">
          <div>监听 <ApiLink name="tag" prop="close" /> 事件，通过开关控制显示隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
