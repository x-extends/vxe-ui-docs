<template>
  <div>
    <CodeLight path="backtop/other/Demo1">
      <template #tip>
        <!--其他-->
        <vxe-tip status="primary" :title="$t('app.compMenu.backtopOther')">
          <div>通过 <ApiLink name="backtop" prop="shadow" /> 控制是否显示按钮阴影，默认为 true，示例中第二个按钮设置为 false 不显示阴影</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="backtop/other/Demo2">
      <template #tip>
        <!--层级-->
        <vxe-tip status="primary" :title="$t('app.compTips.backtopOtherD21')">
          <div>通过 <ApiLink name="backtop" prop="z-index" /> 设置按钮的层级，数值越大越靠上显示，示例中绿色按钮覆盖了蓝色按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
