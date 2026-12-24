<template>
  <div>
    <CodeLight path="select/base/scroll/Demo1">
      <template #tip>
        <!--虚拟滚动（大量数据选项）-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectBaseScroll')">
          <div>默认情况下，当数据量过大时会自动启用，启用规则由 <ApiLink name="select" prop="virtual-y-config" /> 决定</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.selectBaseScrollD12')">
          <div>注：大数据量需请使用 <ApiLink name="select" prop="options" /> 配置数据源</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
