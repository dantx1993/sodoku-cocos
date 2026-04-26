const RES_META = Symbol('resource');

export interface ResourceMeta {
    name: string;
    isDontDestroyOnLoad: boolean;
}

export function resource(name: string = "", dontDestroy: boolean = false) {
    return function <T extends { new(...args: any[]): {} }>(ctor: T) {
        (ctor as any)[RES_META] = { name, isDontDestroyOnLoad: dontDestroy } as ResourceMeta;
        return ctor;
    };
}

// helper lấy metadata
export function getResourceMeta(ctor: Function): ResourceMeta | undefined {
    return (ctor as any)[RES_META];
}