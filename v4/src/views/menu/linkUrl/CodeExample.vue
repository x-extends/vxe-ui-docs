<template>
  <div>
    <CodeLight path="menu/linkUrl/Demo1">
      <template #tip>
        <!--链接模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.menuLinkUrl')">
          <div>通过 <ApiLink name="menu" prop="linkUrl" /> 设置链接和  <ApiLink name="menu" prop="linkTarget" />  链接触发方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
