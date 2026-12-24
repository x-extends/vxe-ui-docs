<template>
  <div>
    <CodeLight path="radio/template/Demo1">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.radioTemplate')">
          <div>通过自定义插槽实现内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
