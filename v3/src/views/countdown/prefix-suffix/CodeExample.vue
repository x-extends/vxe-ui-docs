<template>
  <div>
    <CodeLight path="countdown/prefix-suffix/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="前缀配置">
          <div>通过 <ApiLink name="countdown" prop="prefix-config" />.<ApiLink name="countdown" prop="content" /> 设置前缀文字内容，示例中显示为 距离结束：X</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/prefix-suffix/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="后缀配置">
          <div>通过 <ApiLink name="countdown" prop="suffix-config" />.<ApiLink name="countdown" prop="content" /> 设置后缀文字内容，示例中显示为 X 秒后结束</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="countdown/prefix-suffix/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="前缀后缀图标">
          <div>通过 <ApiLink name="countdown" prop="prefix-config" />.<ApiLink name="countdown" prop="icon" /> 与 <ApiLink name="countdown" prop="suffix-config" />.<ApiLink name="countdown" prop="icon" /> 设置前缀与后缀图标，示例中前缀为时间图标、后缀为闪电图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
