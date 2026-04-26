// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { BaseSingleton } from "../../../Common/DesignPattern/BaseSington/BaseSingleton";
import { resource } from "../../../Common/DesignPattern/Singleton/Singleton";

@resource("CHECK")
export default class BaseSingletonTest2 extends BaseSingleton<BaseSingletonTest2> {

    public testNumber: number = 13;

    init(): void {
        super.init();
        cc.log("init BaseSingletonTest2");
    }
}
