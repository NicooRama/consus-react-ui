import { ObjectUtils } from "@consus/js-utils";

export const queryParamsObjectToString = (queryParams: any, overridePage = true) => {
    if(ObjectUtils.isObjectEmpty(queryParams)) {
        return ''
    }

    if(overridePage) {
        delete queryParams.page;
    }

    const queryParamsString = Object.keys(queryParams).map((key) => `${key}=${queryParams[key]}`).join('&');

    return `?${queryParamsString}`
}
