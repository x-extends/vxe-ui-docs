<template>
  <div>
    <CodeLight path="alert/title/Demo1">
      <template #tip>
        <!--标题-->
        <vxe-tip status="primary" :title="$t('app.compMenu.alertTitle')">
          <div>通过 <ApiLink name="alert" prop="title" /> 显示标题</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
