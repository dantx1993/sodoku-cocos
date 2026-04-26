// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { ELevel } from "../data/EnumDefination";

const {ccclass, property} = cc._decorator;

@ccclass
export default class LevelButton extends cc.Component {
    @property(cc.Button)
    btn: cc.Button = null;
    @property({ type: cc.Enum(ELevel) })
    levelType: ELevel = ELevel.Beginner;

    private onLvlButtonClicked: (lvlType: ELevel) => void = null;

    public initEvent(): void
    {
        
    }
}
