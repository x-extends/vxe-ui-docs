<template>
  <div>
    <CodeLight path="tabs/beforeChangeMethod/Demo1">
      <template #tip>
        <!--拦截页签切换-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsBeforeChangeMethod')">
          <div>切换页签逻辑控制， <ApiLink name="tabs" prop="before-change-method" /> 方法拦截页签是否允许切换</div>
        </vxe-tip>
        <!--支持同步或异步-->
        <vxe-tip status="success" :title="$t('app.compTips.tabsBeforeChangeMethodD12')">
          <div>通过 <ApiLink name="tabs" prop="before-change-method" /> 设置支持同步或异步</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
