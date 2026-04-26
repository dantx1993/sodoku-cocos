// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { BindingData } from "../../../common/data/model/TheArchitect.BindingData";

const { ccclass, property } = cc._decorator;

@ccclass
export default class TestScript extends cc.Component {
    testData: BindingData<number> = new BindingData(0);

    protected onLoad(): void {
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
    }

    onKeyDown(event: cc.Event.EventKeyboard) {
        switch (event.keyCode) {
            case cc.macro.KEY.p:
                cc.log("Bạn vừa nhấn phím P");
                this.testData.value += 1;
                break;
            case cc.macro.KEY.space:
                cc.log("Bạn vừa nhấn phím SPACE");
                break;
        }
    }
}
