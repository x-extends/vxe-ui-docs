<template>
  <div>
    <CodeLight path="form-design/pcAndMobile/Demo1">
      <template #tip>
        <!--同时配置 PC 端和移动端-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formDesignPcAndMobile')">
          <div>通过 <ApiLink name="form-design" prop="show-mobile" /> 开启移动端设计器，与 PC 端设计器同时显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
