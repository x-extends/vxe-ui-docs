<template>
  <div>
    <CodeLight path="badge/dot/Demo1">
      <template #tip>
        <!--小圆点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.badgeDot')">
          <div>通过 <ApiLink name="badge" prop="dot" /> 显示小圆点样式，通过 content 设置徽章内容，适用于只需提示、无需显示具体数量的场景</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
