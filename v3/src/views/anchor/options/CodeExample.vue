<template>
  <div>
    <CodeLight path="anchor/options/Demo1">
      <template #tip>
        <!--配置式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.anchorOptions')">
          <div>通过 <ApiLink name="anchor" prop="options" /> 配置锚点链接，通过 <ApiLink name="anchor-link" prop="children" /> 配置嵌套子级</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
