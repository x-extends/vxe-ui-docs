<template>
  <div>
    <CodeLight path="modal/modal/multiple/Demo1" preview-path="/resource/docsImg/modal_modal_multiple.gif">
      <template #tip>
        <vxe-tip status="primary" title="多窗口">
          <div>通过 <ApiLink name="modal" prop="mask" /> 关闭遮罩层和 <ApiLink name="modal" prop="lock-view" /> 设置不锁视图可以实现同一时刻弹出多个窗口</div>
        </vxe-tip>
      </template>
    </CodeLight>

      <CodeLight path="modal/modal/multiple/Demo2">
        <template #tip>
          <vxe-tip status="primary" title="唯一弹框">
            <div>唯一弹框，通过设置 <ApiLink name="modal" prop="id" /> 来实现唯一，当 <ApiLink name="modal" prop="id" /> 相同时，同一时刻只会弹出一个。</div>
          </vxe-tip>
        </template>
      </CodeLight>
  </div>
</template>
