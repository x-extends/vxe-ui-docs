<template>
  <div>
    <CodeLight path="carousel/showIndicators/Demo1">
      <template #tip>
        <!--指示器-->
        <vxe-tip status="primary" :title="$t('app.compMenu.carouselShowIndicators')">
          <div>可以通过 <ApiLink name="carousel" prop="show-indicators" /> 来显示指示器</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="carousel/showIndicators/Demo2">
      <template #tip>
        <!--纵向排版-->
        <vxe-tip status="primary" :title="$t('app.compTips.carouselShowIndicatorsD21')">
          <div>通过 <ApiLink name="carousel" prop="vertical" /> 设置纵向排版</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
