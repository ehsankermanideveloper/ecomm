import Breadcrumb from '@/components/breadcrumb'
import ContainerPrimary from '@/components/containers/primary'
import LoadingFilter from '@/components/productList/filters/Loadingfilter'
import SkeletonProductList from '@/components/productList/SkeletonProductList'
import { Skeleton } from '@/components/ui/skeleton'
import React from 'react'

export default function loading() {
    return (
        <div>
            <ContainerPrimary className="relative flex flex-col lg:gap-8">
                <Breadcrumb className="col-span-12 my-2 lg:my-4" data={[]} />
                <section className="grid grid-cols-4 gap-4">
                    <section className="col-span-1">
                        <LoadingFilter />
                    </section>
                    <section className="col-span-3 flex flex-col gap-4">
                        <div className="flex w-full items-center justify-between ">
                            {/* سمت چپ: آیکن‌ها و دراپ‌داون */}
                            <div className="flex items-center gap-3">
                                {/* آیکون لیست */}
                                <Skeleton className="h-7 w-7 rounded-md" />

                                {/* آیکون گرید */}
                                <Skeleton className="h-7 w-7 rounded-md" />

                                {/* دراپ‌داون مرتب‌سازی */}
                                <Skeleton className="h-10 w-32 rounded-md" />

                                {/* متن "مرتب‌سازی بر اساس:" */}
                                <Skeleton className="h-5 w-28" />
                            </div>

                            {/* عنوان دسته‌بندی */}
                            <Skeleton className="h-6 w-40" />
                        </div>
                        <SkeletonProductList />
                    </section>
                </section>
            </ContainerPrimary>
        </div>
    )
}
