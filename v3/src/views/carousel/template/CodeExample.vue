<template>
  <div>
    <CodeLight path="carousel/template/Demo1">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.carouselTemplate')">
          <div>通过默认插槽自定义轮播项内容，示例中使用 img 图片替换 url 属性的默认渲染</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
