<template>
  <div>
    <CodeLight path="card/border/Demo1">
      <template #tip>
        <!--显示/隐藏边框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cardBorder')">
          <div>通过 <ApiLink name="card" prop="border" /> 设置边框显示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="card/border/Demo2">
      <template #tip>
        <!--不显示边框-->
        <vxe-tip status="primary" :title="$t('app.compTips.cardBorderD21')">
          <div>通过 <ApiLink name="card" prop="border" /> 关闭边框显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
