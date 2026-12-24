<template>
  <div>
    <CodeLight path="menu/collapsed/Demo1">
      <template #tip>
        <!--可折叠-->
        <vxe-tip status="primary" :title="$t('app.compMenu.menuCollapsed')">
          <div>通过 <ApiLink name="layout-aside" prop="collapsed" /> 设置单未折叠状态，左侧栏会自动联动菜单样式</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.menuCollapsedD12')">
          <div>折叠功能必须配合 <ApiLink name="layout-aside" /> 组件使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="menu/collapsed/Demo2">
      <template #tip>
        <!--自动展开-->
        <vxe-tip status="primary" :title="$t('app.compTips.menuCollapsedD21')">
          <div>通过 <ApiLink name="menu" prop="collapse-fixed" /> 设置鼠标移上去自动展开</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
