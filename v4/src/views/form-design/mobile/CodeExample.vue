<template>
  <div>
    <CodeLight path="form-design/mobile/Demo1">
      <template #tip>
        <!--仅移动端-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formDesignMobile')">
          <div>通过 <ApiLink name="form-design" prop="show-pc" /> 和 <ApiLink name="form-design" prop="show-mobile" /> 只显示移动端设计器</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
