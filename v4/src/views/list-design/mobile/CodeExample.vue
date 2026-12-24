<template>
  <div>
    <CodeLight path="list-design/mobile/Demo1">
      <template #tip>
        <!--移动端设计器-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listDesignMobile')">
          <div>通过 <ApiLink name="list-design" prop="show-pc" /> 和 <ApiLink name="list-design" prop="show-mobile" /> 只显示移动端设计器</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
