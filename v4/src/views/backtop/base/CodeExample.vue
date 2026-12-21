<template>
  <div>
    <CodeLight path="backtop/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.backtopBase')">
          <div>通过 <ApiLink name="backtop" prop="target" /> 指定监听滚动的容器，滚动超过阈值后显示按钮，点击按钮回到顶部</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="backtop/base/Demo2">
      <template #tip>
        <!--显示阈值-->
        <vxe-tip status="primary" :title="$t('app.compTips.backtopBaseD21')">
          <div>通过 <ApiLink name="backtop" prop="threshold" /> 设置显示按钮的滚动阈值，默认为 20</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="backtop/base/Demo3">
      <template #tip>
        <!--点击事件-->
        <vxe-tip status="primary" :title="$t('app.compTips.backtopBaseD31')">
          <div>点击按钮会触发 <ApiLink name="backtop" prop="click" /> 事件，示例中点击后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
