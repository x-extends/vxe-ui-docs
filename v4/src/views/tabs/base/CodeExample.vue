<template>
  <div>
    <CodeLight path="tabs/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsBase')">
          <div>演示 <ApiLink name="tabs" /> 的页签</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/base/Demo2">
      <template #tip>
        <!--带间距-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsBaseD21')">
          <div>演示 <ApiLink name="tabs" /> 的带间距</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
