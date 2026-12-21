<template>
  <div>
    <CodeLight path="countdown/template/Demo1">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.countdownTemplate')">
          <div>通过 default 插槽自定义倒计时的内容模板，插槽参数 diffConf 提供剩余时间的各字段与完成状态，示例中显示为 还剩余 X 时 X 分 X 秒，完成状态：done</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/template/Demo2">
      <template #tip>
        <!--自定义前缀和后缀-->
        <vxe-tip status="primary" :title="$t('app.compTips.countdownTemplateD21')">
          <div>通过 prefix 插槽自定义前缀内容，通过 suffix 插槽自定义后缀内容，示例中显示为 倒计时：X，即将开始</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
