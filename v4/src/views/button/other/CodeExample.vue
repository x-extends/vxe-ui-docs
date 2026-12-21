<template>
  <div>
    <CodeLight path="button/other/Demo1">
      <template #tip>
        <!--其他-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonOther')">
          <div>通过 <ApiLink name="button" prop="shadow" /> 设置按钮阴影</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/other/Demo2">
      <template #tip>
        <!--原生标题与自定义类名-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonOtherD21')">
          <div><ApiLink name="button" prop="title" /> 设置原生标题提示，<ApiLink name="button" prop="class-name" /> 设置自定义类名</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/other/Demo3">
      <template #tip>
        <!--鼠标移入移出事件-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonOtherD31')">
          <div>鼠标移入、移出按钮会触发 <ApiLink name="button" prop="mouseenter" />、<ApiLink name="button" prop="mouseleave" /> 事件</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/other/Demo4">
      <template #tip>
        <!--焦点控制-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonOtherD41')">
          <div>调用 <ApiLink name="button" prop="focus" />、<ApiLink name="button" prop="blur" /> 方法控制按钮焦点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
