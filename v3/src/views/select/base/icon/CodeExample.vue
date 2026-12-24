<template>
  <div>
    <CodeLight path="select/base/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectBaseIcon')">
          <div>通过自定义插槽实现前缀图标，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
