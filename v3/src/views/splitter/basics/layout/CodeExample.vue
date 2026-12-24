<template>
  <div>
    <CodeLight path="splitter/basics/layout/Demo1">
      <template #tip>
        <!--组合布局-->
        <vxe-tip status="primary" :title="$t('app.compMenu.splitterBasicsLayout')">
          <div>组合布局使用两两组合，即每层面板上下与左右搭配，按层次堆积，可以非常灵活的组合起来使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="splitter/basics/layout/Demo2">
      <template #tip>
        <!--布局二-->
        <vxe-tip status="primary" :title="$t('app.compTips.splitterBasicsLayoutD21')">
          <div>演示 <ApiLink name="splitter" /> 的布局二</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="splitter/basics/layout/Demo3">
      <template #tip>
        <!--布局三-->
        <vxe-tip status="primary" :title="$t('app.compTips.splitterBasicsLayoutD31')">
          <div>演示 <ApiLink name="splitter" /> 的布局三</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="splitter/basics/layout/Demo4">
      <template #tip>
        <!--布局四-->
        <vxe-tip status="primary" :title="$t('app.compTips.splitterBasicsLayoutD41')">
          <div>演示 <ApiLink name="splitter" /> 的布局四</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
