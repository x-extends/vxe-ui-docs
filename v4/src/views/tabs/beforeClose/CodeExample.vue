<template>
  <div>
    <CodeLight path="tabs/beforeClose/Demo1">
      <template #tip>
        <!--拦截页签关闭-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsBeforeClose')">
          <div>关闭逻辑控制， <ApiLink name="tabs" prop="close-config" />.<ApiLink name="tabs" prop="before-method" /> 方法拦截该页签是否允许关闭</div>
        </vxe-tip>
        <!--支持同步或异步-->
        <vxe-tip status="success" :title="$t('app.compTips.tabsBeforeCloseD12')">
          <div>演示 <ApiLink name="tabs" /> 的支持同步或异步</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/beforeClose/Demo2">
      <template #tip>
        <!--卡片风格的页签-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsBeforeCloseD21')">
          <div>演示 <ApiLink name="tabs" /> 的卡片风格的页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/beforeClose/Demo3">
      <template #tip>
        <!--卡片风格-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsBeforeCloseD31')">
          <div>带有边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/beforeClose/Demo4">
      <template #tip>
        <!--圆角边框背景-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsBeforeCloseD41')">
          <div>带有圆角边框背景的卡片风格页签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
