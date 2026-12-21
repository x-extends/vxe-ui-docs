<template>
  <div>
    <CodeLight path="carousel/model/Demo1">
      <template #tip>
        <!--绑定值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.carouselModel')">
          <div>通过 v-model 绑定当前显示的图片，切换时同步更新绑定值</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="carousel/model/Demo2">
      <template #tip>
        <!--纵向排版-->
        <vxe-tip status="primary" :title="$t('app.compTips.carouselModelD21')">
          <div>通过 <ApiLink name="carousel" prop="vertical" /> 设置纵向排版</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
