export declare type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;
export declare function getIn(object: any, keys: string | string[], defaultVal?: any): any;
