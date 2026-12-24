<template>
  <div>
    <CodeLight path="tabs/refreshConfig/Demo1">
      <template #tip>
        <!--可刷新-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsRefreshConfig')">
          <div>通过 <ApiLink name="tabs" prop="refresh-config" /> 设置页签可关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/refreshConfig/Demo2">
      <template #tip>
        <!--显示逻辑控制-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsRefreshConfigD21')">
          <div>显示逻辑控制， <ApiLink name="tabs" prop="refresh-config" />.<ApiLink name="tabs" prop="visible-method" /> 方法判断该页签是否显示刷新按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
