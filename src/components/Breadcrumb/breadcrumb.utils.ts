export const createBreadcrumbItem = (label: string, link: string) => ({label, link});

export const createBreadcrumbItems = (items: [string, string][]) => {
    return items.map(item => createBreadcrumbItem(item[0], item[1]));
}
