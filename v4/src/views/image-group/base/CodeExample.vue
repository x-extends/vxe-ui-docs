<template>
  <div>
    <CodeLight path="image-group/base/Demo1">
      <template #tip>
        <!--设置宽高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imageGroupBase')">
          <div>用于显示一组图片</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="image-group/base/Demo2">
      <template #tip>
        <!--对象格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.imageGroupBaseD21')">
          <div>演示 <ApiLink name="image-group" /> 的对象格式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
