<template>
  <div>
    <CodeLight path="modal/modal/remember/Demo1">
      <template #tip>
        <!--保留状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalRemember')">
          <div>可以通过设置 <ApiLink name="modal" prop="remember" /> 开启保留状态，会在每次打开时恢复最后一次操作的状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
