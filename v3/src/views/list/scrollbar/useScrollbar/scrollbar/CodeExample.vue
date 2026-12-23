<template>
  <div>
    <CodeLight path="list/scrollbar/useScrollbar/scrollbar/Demo1">
      <template #tip>
        <!--使用滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listScrollbarUseScrollbarScrollbar')">
          <div>默认使用原生滚动条，开启 <ApiLink name="list" prop="use-scrollbar" /> 后会使用虚拟滚动条，滚动条的样式与行为可以通过 scrollbar-config 进一步调整</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="list/scrollbar/useScrollbar/scrollbar/Demo2">
      <template #tip>
        <!--是否显示滚动条-->
        <vxe-tip status="primary" :title="$t('app.compTips.listScrollbarUseScrollbarScrollbarD21')">
          <div>通过 <ApiLink name="list" prop="scrollbar-config" />.<ApiLink name="list" prop="xConfig" />.<ApiLink name="list" prop="visible" /> 与 <ApiLink name="list" prop="scrollbar-config" />.<ApiLink name="list" prop="yConfig" />.<ApiLink name="list" prop="visible" /> 分别控制横向、纵向滚动条是否显示，示例中通过开关动态切换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
