<template>
  <div>
    <CodeLight path="tabs/height/Demo1">
      <template #tip>
        <!--设置高度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tabsHeight')">
          <div>可以实现头部固定</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tabs/height/Demo2">
      <template #tip>
        <!--自适应父容器高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.tabsHeightD21')">
          <div>通过 <ApiLink name="tabs" prop="height" /> 设置高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
