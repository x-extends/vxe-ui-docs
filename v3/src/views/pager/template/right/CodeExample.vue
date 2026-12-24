<template>
  <div>
    <CodeLight path="pager/template/right/Demo1">
      <template #tip>
        <!--右侧区域-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pagerTemplateRight')">
          <div>通过自定义插槽实现右侧插槽，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
