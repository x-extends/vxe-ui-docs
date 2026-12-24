<template>
  <div>
    <CodeLight path="input/template/prefix/Demo1">
      <template #tip>
        <!--前缀插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.inputTemplatePrefix')">
          <div>通过自定义插槽实现前缀内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
