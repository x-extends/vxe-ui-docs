<template>
  <div>
    <div style="position: relative;">
      <div id="bTmpl2" style="height: 400px;overflow: auto;border: 1px solid red;">
        <div style="height: 150px;">内容111</div>
        <div style="height: 150px;">内容222</div>
        <div style="height: 150px;">内容333</div>
        <div style="height: 150px;">内容444</div>
        <div style="height: 150px;">内容555</div>
        <div style="height: 150px;">内容666</div>
        <div style="height: 150px;">内容777</div>
        <div style="height: 150px;">内容888</div>
      </div>
      <vxe-backtop target="#bTmpl2" right="16" bottom="16">
        <template #bottom>
          <vxe-button icon="vxe-icon-wechat"></vxe-button>
        </template>
      </vxe-backtop>
      <vxe-backtop target="#bTmpl2" right="60" bottom="16" :show-bottom="false">
        <template #bottom>
          <vxe-button icon="vxe-icon-wechat"></vxe-button>
        </template>
      </vxe-backtop>
    </div>
  </div>
</template>
