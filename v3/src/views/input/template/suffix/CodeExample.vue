<template>
  <div>
    <CodeLight path="input/template/suffix/Demo1">
      <template #tip>
        <!--后缀插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.inputTemplateSuffix')">
          <div>通过自定义插槽实现后缀内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
