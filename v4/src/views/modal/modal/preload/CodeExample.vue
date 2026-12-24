<template>
  <div>
    <CodeLight path="modal/modal/preload/Demo1">
      <template #tip>
        <!--预加载-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalPreload')">
          <div>通过 <ApiLink name="modal" prop="preload" /> 设置为预加载，内容将会被立刻加载而不是等弹出时再加载，对于需要提前加载的场景非常有用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
