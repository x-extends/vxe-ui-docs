<template>
  <div>
    <CodeLight path="notice-bar/template/suffix/Demo1">
      <template #tip>
        <!--自定义后缀模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.noticeBarTemplateSuffix')">
          <div>通过自定义插槽实现后缀，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
