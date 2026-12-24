<template>
  <div>
    <CodeLight path="tabs/preload/Demo1">
      <template #tip>
        <!--预加载页签-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsRoundPreload')">
          <div>默认只加载激活后的的页签，可以通过设置 <ApiLink name="tab-pane" prop="preload" /> 指定额外加载的页签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
