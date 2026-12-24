<template>
  <div>
    <CodeLight path="pager/layout/Demo1">
      <template #tip>
        <!--自定义布局-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pagerLayout')">
          <div>PrevPage 一页、NextPage 下一页</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="pager/layout/Demo2">
      <template #tip>
        <!--跳页与总数-->
        <vxe-tip status="primary" :title="$t('app.compTips.pagerLayoutD21')">
          <div>Jump 跳页、FullJump 完整跳页、PageCount 总页数、Total 总条数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="pager/layout/Demo3">
      <template #tip>
        <!--前几页与后几页-->
        <vxe-tip status="primary" :title="$t('app.compTips.pagerLayoutD31')">
          <div>PrevJump 前几页、NextJump 后几页</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="pager/layout/Demo4">
      <template #tip>
        <!--首页与末页-->
        <vxe-tip status="primary" :title="$t('app.compTips.pagerLayoutD41')">
          <div>Home 首页、End 末页</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="pager/layout/Demo5">
      <template #tip>
        <!--Sizes 每页条数下拉-->
        <vxe-tip status="primary" :title="$t('app.compTips.pagerLayoutD51')">
          <div>演示 <ApiLink name="pager" /> 的Sizes 每页条数下拉</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="pager/layout/Demo6">
      <template #tip>
        <!--简版组合-->
        <vxe-tip status="primary" :title="$t('app.compTips.pagerLayoutD61')">
          <div>演示 <ApiLink name="pager" /> 的简版组合</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="pager/layout/Demo7">
      <template #tip>
        <!--标准版组合-->
        <vxe-tip status="primary" :title="$t('app.compTips.pagerLayoutD71')">
          <div>演示 <ApiLink name="pager" /> 的标准版组合</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="pager/layout/Demo8">
      <template #tip>
        <!--详细版组合-->
        <vxe-tip status="primary" :title="$t('app.compTips.pagerLayoutD81')">
          <div>演示 <ApiLink name="pager" /> 的详细版组合</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
