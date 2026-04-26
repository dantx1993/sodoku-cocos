// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import TestScript from "./TestScript";

const {ccclass, property} = cc._decorator;

@ccclass
export default class BindingDataTest extends cc.Component {

    @property(TestScript)
    testScript: TestScript = null;

    protected onLoad(): void {
        this.testScript.testData.registerNotify(this.listenTestData);
    }

    private listenTestData(v: number) {
        cc.log(`Giá trị là: ${v}`)
    }
}
