<template>
  <div>
    <CodeLight path="pager/template/left/Demo1">
      <template #tip>
        <!--左侧区域-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pagerTemplateLeft')">
          <div>通过自定义插槽实现左侧插槽，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
