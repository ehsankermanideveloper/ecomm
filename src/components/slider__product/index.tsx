'use client'
import { I3DCubeScan, ProfileAdd } from 'iconsax-react'
import { useEffect, useState } from 'react'
import ButtonModal from '../button__modal'
import Modal from '../modal'
import ModalProductGallery from '../modal__product-gallery'
import data from './data'
import useLargeScreen from '@/hooks/useLargeScreen'
import Base64File from '../base64file'

type Props = {
    galleries: {
        id: string
        priority: number
        file: {
            mimeType: 'image/jpeg'
            link: string
            type: 'IMAGE' | 'VIDEO'
        }
    }[]
}

export default function SliderProduct({ galleries }: Props) {
    const largeScreen = useLargeScreen()

    const [slide, setSlide] = useState(0)

    const [arrayData, setArrayData] = useState([])

    useEffect(() => {
        galleries.forEach((item) => {
            fetch(item.file.link)
                .then((r) => r.text())
                .then((res) => {
                    setArrayData((v) => [...v, res])
                })
                .catch((error) => {
                    console.error('Error fetching the image:', error)
                })
        })
    }, [arrayData.length <= galleries.length])

    return (
        <>
            <div className="flex items-center gap-5">
                {/* image pagination : show on desktop  */}
                <div className="relative hidden flex-col gap-5 lg:flex">
                    {galleries.map(
                        ({ priority, file }, index) =>
                            index < 3 && (
                                <button
                                    type="button"
                                    key={`product-mini-slide-${index}`}
                                    className="relative aspect-square w-32 overflow-hidden rounded-2xl border"
                                    onClick={() => {
                                        setSlide(index)
                                    }}
                                >
                                    <Base64File {...file} />
                                </button>
                            )
                    )}

                    <ButtonModal
                        activeModal="product-gallery"
                        className="relative aspect-square w-32 overflow-hidden rounded-2xl border"
                    >
                        <Base64File {...galleries[3].file} />

                        <div className="absolute inset-0 z-10 flex h-full w-full items-center justify-center bg-black/40 text-3xl font-bold text-white">
                            +{data.length - 4}
                        </div>
                    </ButtonModal>
                </div>

                {/* SLIDE IMAGE */}
                <div className="relative aspect-square w-[37.8125rem] overflow-hidden rounded-2xl">
                    <Base64File {...galleries[slide].file} />

                    {/* change model button */}
                    <button
                        type="button"
                        className="absolute start-5 top-5 z-10 flex rounded-lg bg-white px-2.5 py-1.5 text-black shadow"
                    >
                        <ProfileAdd
                            size={largeScreen ? 24 : 16}
                            variant="Bold"
                        />
                        <span className="text-xs font-semibold lg:text-xl">
                            Change Model
                        </span>
                    </button>

                    {/* 3D button */}
                    <button
                        type="button"
                        className="absolute end-5 top-5 z-10 flex aspect-square w-12 items-center justify-center rounded-full bg-white text-black shadow"
                    >
                        <I3DCubeScan size="24" variant="Outline" />
                    </button>

                    {/* bullet : show on mobile  */}
                    <div className="absolute bottom-5 start-5 z-10 flex gap-1 lg:hidden">
                        {galleries.map((item, index) => (
                            <button
                                key={`product-bullet-${index}`}
                                type="button"
                                className={`h-2 ${index == slide ? 'w-6 bg-white' : 'w-2 bg-[#838383]'} rounded-full duration-300`}
                                onClick={() => setSlide(index)}
                            ></button>
                        ))}
                    </div>
                </div>
            </div>

            <Modal
                modalName="product-gallery"
                closeBack
                className="lg:max-w-2xl"
                component={
                    <ModalProductGallery
                        galleries={galleries}
                        data={arrayData}
                    />
                }
            />
        </>
    )
}
