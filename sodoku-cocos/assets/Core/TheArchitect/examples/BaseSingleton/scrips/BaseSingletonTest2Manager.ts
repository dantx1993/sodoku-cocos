// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import BaseSingletonTest from "./BaseSingletonTest";
import BaseSingletonTest2 from "./BaseSingletonTest2";

const {ccclass, property} = cc._decorator;

@ccclass
export default class NewClass extends cc.Component {

    protected onLoad(): void {

        cc.log(`Check: Test1 - ${BaseSingletonTest.instance().testNumber} | Test2 - ${BaseSingletonTest2.instance().testNumber}`);

    }
}
