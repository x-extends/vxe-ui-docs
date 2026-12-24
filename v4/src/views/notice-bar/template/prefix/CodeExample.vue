<template>
  <div>
    <CodeLight path="notice-bar/template/prefix/Demo1">
      <template #tip>
        <!--自定义前缀模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.noticeBarTemplatePrefix')">
          <div>通过自定义插槽实现前缀，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
