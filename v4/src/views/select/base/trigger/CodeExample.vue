<template>
  <div>
    <CodeLight path="select/base/trigger/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">
          <div>通过 <ApiLink name="select" prop="popup-config" />.<ApiLink name="select" prop="trigger" /> 来设置下拉面板的触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="select/base/trigger/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="设置为点击图标触发">
          <div>演示 <ApiLink name="select" /> 的设置为点击图标触发</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="select/base/trigger/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="设置为手动触发">
          <div>演示 <ApiLink name="select" /> 的设置为手动触发</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
