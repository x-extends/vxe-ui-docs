<template>
  <div>
    <CodeLight path="form-design/template/titlePrefix/Demo1">
      <template #tip>
        <!--自定义标题前缀模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formDesignTemplateTitlePrefix')">
          <div>通过自定义插槽实现标题前缀模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
