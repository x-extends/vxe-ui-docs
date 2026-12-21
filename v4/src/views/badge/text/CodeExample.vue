<template>
  <div>
    <CodeLight path="badge/text/Demo1">
      <template #tip>
        <!--自定义文字-->
        <vxe-tip status="primary" :title="$t('app.compMenu.badgeText')">
          <div>通过 content 设置徽章内容，通过 <ApiLink name="badge" prop="text" /> 自定义徽标显示的文字，设置后将替代 count 显示的数字；示例中第一个徽章同时设置 count 和 text，徽标显示 text 的内容，第二个徽章未设置 count，直接显示 text</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
