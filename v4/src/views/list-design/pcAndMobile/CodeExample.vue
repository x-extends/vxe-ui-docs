<template>
  <div>
    <CodeLight path="list-design/pcAndMobile/Demo1">
      <template #tip>
        <!--PC 端和移动端设计器-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listDesignPcAndMobile')">
          <div>通过 <ApiLink name="list-design" prop="show-mobile" /> 开启移动端设计器，与 PC 端设计器同时显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
