// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { getResourceMeta } from "../../../Common/DesignPattern/Singleton/Singleton";
import BaseSingletonTest from "./BaseSingletonTest";
import BaseSingletonTest2 from "./BaseSingletonTest2";

const {ccclass, property} = cc._decorator;

@ccclass("BaseSingletonTest1Manager")
export default class BaseSingletonTest1Manager extends cc.Component {

    @property(cc.Button)
    btnChangeScene: cc.Button = null;

    protected onLoad(): void {

        cc.log(`Check: Test1 - ${BaseSingletonTest.instance().testNumber} | Test2 - ${BaseSingletonTest2.instance().testNumber}`);
        BaseSingletonTest.instance().testNumber = 15;
        BaseSingletonTest2.instance().testNumber = 20;
        this.btnChangeScene.node.on('click', this.onClickButton, this);
        // cc.log(`Check decorator: ${BaseSingletonTest["__resource"].name}`);
        
        const meta = getResourceMeta((BaseSingletonTest2));
        cc.log(`Check decorator: ${meta?.name}|${meta?.isDontDestroyOnLoad}`);
    }

    onClickButton() {
        cc.director.loadScene("BaseSingletonTest2");
    }
}
