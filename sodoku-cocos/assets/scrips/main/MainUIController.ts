// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

const { ccclass, property } = cc._decorator;
import { BindingData } from "../../core/the_architect/common/data/model/TheArchitect.BindingData";

@ccclass
export default class MainUIController extends cc.Component {

    @property(cc.Button)
    btnNewGame: cc.Button = null;
    @property(cc.Button)
    btnEnableContinue: cc.Button = null;
    @property(cc.Button)
    btnDisableContinue: cc.Button = null;
    @property(cc.Button)
    btnQuitGame: cc.Button = null;
    @property(cc.Button)
    btnSetting: cc.Button = null;
    @property(cc.Button)
    btnStatistic: cc.Button = null;
    @property(cc.Button)
    btnSound: cc.Button = null;
}
