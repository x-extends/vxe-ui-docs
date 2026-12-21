<template>
  <div>
    <CodeLight path="card/padding/Demo1">
      <template #tip>
        <!--显示/隐藏边距-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cardPadding')">
          <div>默认是显示边距的，可以通过 padding 属性设置间距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="card/padding/Demo2">
      <template #tip>
        <!--不显示边距-->
        <vxe-tip status="primary" :title="$t('app.compTips.cardPaddingD21')">
          <div>通过 <ApiLink name="card" prop="padding" /> 关闭边距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="card/padding/Demo3">
      <template #tip>
        <!--不显示边距和边框-->
        <vxe-tip status="primary" :title="$t('app.compTips.cardPaddingD31')">
          <div>通过 <ApiLink name="card" prop="padding" /> 关闭边距，通过 <ApiLink name="card" prop="border" /> 关闭边框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
