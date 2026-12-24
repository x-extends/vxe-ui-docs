<template>
  <div>
    <CodeLight path="modal/modal/minimizeLayout/Demo1">
      <template #tip>
        <!--自定义窗口最小化的排列方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalMinimizeLayout')">
          <div>通过 <ApiLink name="modal" prop="zoom-config" />.<ApiLink name="modal" prop="minimizeLayout" /> 设置窗口最小化的排列方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/modal/minimizeLayout/Demo2">
      <template #tip>
        <!--横向排列方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.modalModalMinimizeLayoutD21')">
          <div>演示 <ApiLink name="modal" /> 的横向排列方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
