<template>
  <div>
    <CodeLight path="result/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.resultBase')">
          <div>通过 <ApiLink name="result" prop="title" /> 设置标题、<ApiLink name="result" prop="content" /> 设置内容，未设置图标时显示默认图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
