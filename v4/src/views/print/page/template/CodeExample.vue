<template>
  <div>
    <CodeLight path="print/page/template/Demo1">
      <template #tip>
        <!--自定义模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.printPageTemplate')">
          <div>通过自定义插槽实现模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
