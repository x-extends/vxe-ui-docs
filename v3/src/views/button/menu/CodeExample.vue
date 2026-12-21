<template>
  <div>
    <CodeLight path="button/menu/Demo1">
      <template #tip>
        <!--使用右键菜单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonMenu')">
          <div>演示 <ApiLink name="button" /> 的使用右键菜单</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
