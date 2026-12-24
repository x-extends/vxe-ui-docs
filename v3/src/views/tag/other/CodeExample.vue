<template>
  <div>
    <CodeLight path="tag/other/Demo1">
      <template #tip>
        <!--其他-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tagOther')">
          <div>通过 <ApiLink name="tag" prop="title" /> 参数设置原生提示，鼠标悬停查看效果</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
