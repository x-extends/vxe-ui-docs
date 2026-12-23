<template>
  <div>
    <CodeLight path="form/config/overflow/Demo1">
      <template #tip>
        <!--溢出隐藏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigOverflow')">
          <div>默认是自动换行</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/overflow/Demo2">
      <template #tip>
        <!--超出隐藏-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigOverflowD21')">
          <div>启用 <ApiLink name="form" prop="title-overflow" /> 之后，标题会自动显示超出隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
