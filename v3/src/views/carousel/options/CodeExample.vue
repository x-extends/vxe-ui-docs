<template>
  <div>
    <CodeLight path="carousel/options/Demo1">
      <template #tip>
        <!--配置式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.carouselOptions')">
          <div>可以通过 <ApiLink name="carousel" prop="options" /> 配置数据列表</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="carousel/options/Demo2">
      <template #tip>
        <!--纵向排版-->
        <vxe-tip status="primary" :title="$t('app.compTips.carouselOptionsD21')">
          <div>通过 <ApiLink name="carousel" prop="vertical" /> 设置纵向排版</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
