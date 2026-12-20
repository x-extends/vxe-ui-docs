<template>
  <div>
    <CodeLight path="context-menu/icon/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="前缀与后缀图标">
          <div>通过 <ApiLink name="context-menu" prop="options" />.<ApiLink name="context-menu" prop="prefixConfig" /> | <ApiLink name="context-menu" prop="options" />.<ApiLink name="context-menu" prop="suffixConfig" /> 配置菜前缀和后缀</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="context-menu/icon/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="配置后缀">
          <div>演示 <ApiLink name="context-menu" /> 的配置后缀</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
