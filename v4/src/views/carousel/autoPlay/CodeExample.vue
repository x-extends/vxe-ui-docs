<template>
  <div>
    <CodeLight path="carousel/autoPlay/Demo1">
      <template #tip>
        <!--自动切换-->
        <vxe-tip status="primary" :title="$t('app.compMenu.carouselAutoPlay')">
          <div>通过 <ApiLink name="carousel" prop="auto-play" /> 开启自动播放，通过 <ApiLink name="carousel" prop="interval" /> 指定自动切换的时间间隔</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="carousel/autoPlay/Demo2">
      <template #tip>
        <!--纵向排版-->
        <vxe-tip status="primary" :title="$t('app.compTips.carouselAutoPlayD21')">
          <div>通过 <ApiLink name="carousel" prop="vertical" /> 设置纵向排版</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
