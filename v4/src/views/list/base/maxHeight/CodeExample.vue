<template>
  <div>
    <CodeLight path="list/base/maxHeight/Demo1">
      <template #tip>
        <!--最大高度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listBaseMaxHeight')">
          <div>通过 <ApiLink name="list" prop="max-height" /> 设置列表最大高度，内容不足时按内容高度显示，示例中通过单选按钮动态切换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
