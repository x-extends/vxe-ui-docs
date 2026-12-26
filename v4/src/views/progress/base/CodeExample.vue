<template>
  <div>
    <CodeLight path="progress/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.progressBase')">
          <div>通过 <ApiLink name="progress" prop="model-value" /> 设置进度值，默认显示为线形进度条</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="progress/base/Demo2">
      <template #tip>
        <!--点击事件-->
        <vxe-tip status="primary" :title="$t('app.compTips.progressBaseD21')">
          <div>点击进度条会触发 <ApiLink name="progress" prop="click" /> 事件，示例中点击后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
