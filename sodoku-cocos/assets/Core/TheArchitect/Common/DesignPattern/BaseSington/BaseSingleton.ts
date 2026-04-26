// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

const { ccclass, property } = cc._decorator;

export class SingletonCollection {
    // key = constructor (Function), value = instance
    public static readonly instances: Map<Function, any> = new Map();
}

export abstract class BaseSingleton<TSelf extends BaseSingleton<TSelf>> {
    // Lấy instance theo chính class gọi (polymorphic this)
    static instance<TClass extends BaseSingleton<TClass>>(this: new () => TClass): TClass {
        const ctor = this as any as Function;
        let obj = SingletonCollection.instances.get(ctor) as TClass | undefined;
        if (!obj) {
        obj = new this();
        SingletonCollection.instances.set(ctor, obj);
        obj.init();
        }
        return obj;
    }

    
    protected init(): void {  }

    /** Tương đương public virtual void Load() */
    public load(): void { /* override nếu cần */ }

    // Xoá instance để tạo lại khi gọi lại instance
    static resetSingleton<TClass extends BaseSingleton<TClass>>(this: new () => TClass): void {
        const ctor = this as any as Function;
        if (SingletonCollection.instances.has(ctor)) {
            SingletonCollection.instances.delete(ctor);
        }
    }
}
