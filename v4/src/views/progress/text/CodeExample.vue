<template>
  <div>
    <CodeLight path="progress/text/Demo1">
      <template #tip>
        <!--进度文本-->
        <vxe-tip status="primary" :title="$t('app.compMenu.progressText')">
          <div>通过 <ApiLink name="progress" prop="show-text" /> 控制是否显示进度文本，默认显示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="progress/text/Demo2">
      <template #tip>
        <!--文本内部显示-->
        <vxe-tip status="primary" :title="$t('app.compTips.progressTextD21')">
          <div>通过 <ApiLink name="progress" prop="text-inside" /> 将进度文本显示在进度条内部</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="progress/text/Demo3">
      <template #tip>
        <!--格式化文本-->
        <vxe-tip status="primary" :title="$t('app.compTips.progressTextD31')">
          <div>通过 <ApiLink name="progress" prop="format-method" /> 自定义进度文本内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
