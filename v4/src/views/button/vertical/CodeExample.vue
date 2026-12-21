<template>
  <div>
    <CodeLight path="button/vertical/Demo1">
      <template #tip>
        <!--排版方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonVertical')">
          <div>通过 <ApiLink name="button-group" prop="vertical" /> 设置为垂直排版</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/vertical/Demo2">
      <template #tip>
        <!--文本按钮组的纵向排版-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonVerticalD21')">
          <div>通过 <ApiLink name="button-group" prop="vertical" /> 开启纵向排列，通过 <ApiLink name="button-group" prop="mode" /> 设置显示模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
