<template>
  <div>
    <CodeLight path="drawer/multiple/Demo1">
      <template #tip>
        <!--同时弹出多个抽屉-->
        <vxe-tip status="primary" :title="$t('app.compMenu.drawerMultiple')">
          <div>通过 <ApiLink name="drawer" prop="mask" /> 关闭遮罩层和 <ApiLink name="drawer" prop="lock-view" /> 设置不锁视图可以实现同一时刻弹出多个抽屉</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="drawer/multiple/Demo2">
      <template #tip>
        <!--唯一弹框-->
        <vxe-tip status="primary" :title="$t('app.compTips.drawerMultipleD21')">
          <div>唯一弹框，通过设置 <ApiLink name="drawer" prop="id" /> 来实现唯一，当 <ApiLink name="drawer" prop="id" /> 相同时，同一时刻只会弹出一个。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
