<template>
  <div>
    <CodeLight path="form/config/width/Demo1">
      <template #tip>
        <!--标题宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigWidth')">
          <div>默认自适应内容宽度</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.formConfigWidthD12')">
          <div>需要注意的是标题宽度设置仅对左右布局时有效</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/width/Demo2">
      <template #tip>
        <!--固定宽度-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigWidthD21')">
          <div>固定宽度，通过 <ApiLink name="form" prop="title-width" /> 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/width/Demo3">
      <template #tip>
        <!--自适应宽度-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigWidthD31')">
          <div>标题宽度支持自适应 <ApiLink name="form" prop="title-width" />='auto'，会自适应调整为最大的宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
