<template>
  <div>
    <CodeLight path="countdown/prefix-suffix/Demo1">
      <template #tip>
        <!--前缀后缀配置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.countdownPrefixSuffix')">
          <div>通过 <ApiLink name="countdown" prop="prefix-config" />.<ApiLink name="countdown" prop="content" /> 设置前缀文字内容，示例中显示为 距离结束：X</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/prefix-suffix/Demo2">
      <template #tip>
        <!--后缀配置-->
        <vxe-tip status="primary" :title="$t('app.compTips.countdownPrefixSuffixD21')">
          <div>通过 <ApiLink name="countdown" prop="suffix-config" />.<ApiLink name="countdown" prop="content" /> 设置后缀文字内容，示例中显示为 X 秒后结束</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/prefix-suffix/Demo3">
      <template #tip>
        <!--前缀后缀图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.countdownPrefixSuffixD31')">
          <div>通过 <ApiLink name="countdown" prop="prefix-config" />.<ApiLink name="countdown" prop="icon" /> 与 <ApiLink name="countdown" prop="suffix-config" />.<ApiLink name="countdown" prop="icon" /> 设置前缀与后缀图标，示例中前缀为时间图标、后缀为闪电图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
