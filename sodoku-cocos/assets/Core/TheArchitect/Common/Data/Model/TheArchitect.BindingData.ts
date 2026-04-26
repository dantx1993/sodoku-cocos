import { IDataModel } from "./TheArchitect.IDataModel";

export type BindingDataListener<T> = (val: T) => void;

export class BindingData<T> implements IDataModel {
    private data: T | null = null;
    private onChanged: BindingDataListener<T>[] = [];

    get value(): T | null {
        return this.data;
    }
    set value(v: T | null) {
        if (this.isEquals(this.data, v)) return;
        this.setValueAndForceNotify(v as T);
    }

    constructor(initialValue?: T) { 
        if (arguments.length) { // list param
            if (initialValue !== undefined) {
                this.setValueOnly(initialValue);
            }
        }
    }

    public setValueOnly(value: T): void {
        this.data = value;
    }
    public setValueAndForceNotify(value: T): void {
        this.setValueOnly(value);
        this.forceNotify();
    }

    private forceNotify(): void {
        for (let i = this.onChanged.length - 1; i >= 0; --i) {
            const cb = this.onChanged[i];
            if (!cb) { this.onChanged.splice(i, 1); continue; }
            try {
                cb(this.data as T);
            }
            catch (e) {
                // nếu callback ném lỗi → loại bỏ như C#
                if (i >= 0 && i < this.onChanged.length) {
                    this.onChanged.splice(i, 1);
                }
                if (typeof cc !== "undefined" && cc.error) cc.error(e);
            }
        }
    }

    public registerNotify(onChanged: BindingDataListener<T>): void {
        this.registerNotifyOnChanged(onChanged);
        try { onChanged?.(this.value as T); } catch { }
    }
    public registerNotifyOnChanged(onChanged: BindingDataListener<T>): void {
        if (!onChanged) return;
        if (this.onChanged.indexOf(onChanged) !== -1) return;
        this.onChanged.push(onChanged);
    }
    public unregister(onChanged: BindingDataListener<T>): void {
        const idx = this.onChanged.indexOf(onChanged);
        if (idx >= 0) this.onChanged.splice(idx, 1);
    }

    public toString(): string {
        return JSON.stringify(this.data);
    }

    // ---- helpers ----
    private isEquals(a: any, b: any): boolean {
        if (a === b) return true; // primitives / same ref
        try { return JSON.stringify(a) === JSON.stringify(b); }
        catch { return false; }
    }
}
