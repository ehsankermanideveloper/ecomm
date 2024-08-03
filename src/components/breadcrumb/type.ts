type BreadcrumbItemType = {
    title: string
    url: string
}

export type Breadcrumb = {
    data: BreadcrumbItemType[]
    className?: string
}
