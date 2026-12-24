<template>
  <div>
    <CodeLight path="menu/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.menuBase')">
          <div>演示 <ApiLink name="menu" /> 的配置菜单</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
