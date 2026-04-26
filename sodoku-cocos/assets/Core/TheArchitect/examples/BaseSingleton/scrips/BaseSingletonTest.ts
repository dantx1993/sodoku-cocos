// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { BaseSingleton } from "../../../Common/DesignPattern/BaseSington/BaseSingleton";

export default class BaseSingletonTest extends BaseSingleton<BaseSingletonTest> {

    public testNumber: number = 10;

    init(): void {
        super.init();
        cc.log("init BaseSingletonTest");
    }
}
