import Image from '@/components/image'
import { UploadType, addFile } from '@/queries/uploadFile/addFile'
import { useMutation } from '@tanstack/react-query'
import { Trash } from 'iconsax-react'
import {
    ChangeEvent,
    useEffect,
    useRef,
    useState,
    useCallback,
    DragEvent,
} from 'react'
import { TypeOfFile, type UploadImage } from './type'
import { Button } from '@/components/ui/button'
import { toast } from 'react-toastify'
import { cn } from '@/lib/utils'
import UploadCloud from '@/components/icons/uploadCloud'
import Loading from '@/components/loading'

export function UploadImage({
    file: fileUploaded,
    filesID,
    onUpload = () => {},
    allowedMimes,
    error,
    onError = () => {},
    renderFile,
    label,
    ...rest
}: UploadImage) {
    const id = label.split(' ').join('-').toLocaleLowerCase()
    const inputRef = useRef<HTMLInputElement>(null)
    const [files, setFiles] = useState<UploadType[]>([])
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [dragActive, setDragActive] = useState(false)

    const checkMimesType = (type: TypeOfFile) => {
        if (allowedMimes?.includes(type)) return true
        onError('Invalid file type')
        toast.error('Invalid file type')
        return false
    }

    useEffect(() => {
        if (
            fileUploaded &&
            fileUploaded?.length > 0 &&
            fileUploaded.length !== files?.length
        )
            setFiles(fileUploaded)
    }, [fileUploaded])

    const addFileMutation = useMutation({
        mutationKey: ['add-file'],
        mutationFn: addFile,
        onSuccess: (res) => {
            if (res.success && selectedFile) {
                if (!renderFile)
                    setFiles((prevFiles) => [
                        ...prevFiles,
                        {
                            link: res.result.link,
                            id: res.result.id,
                            name: selectedFile.name,
                            size: selectedFile.size,
                            mimeType: selectedFile.type,
                        },
                    ])
                else
                    setFiles([
                        {
                            link: res.result.link,
                            id: res.result.id,
                            name: selectedFile.name,
                            size: selectedFile.size,
                            mimeType: selectedFile.type,
                        },
                    ])
            }
            setSelectedFile(null)
        },
    })

    const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(true)
    }, [])

    const handleDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)
    }, [])

    const handleDrop = useCallback(
        (e: DragEvent<HTMLDivElement>) => {
            e.preventDefault()
            e.stopPropagation()
            setDragActive(false)

            const files = Array.from(e.dataTransfer.files)
            if (files.length > 0) {
                const file = files[0]
                setSelectedFile(file)

                const formData = new FormData()
                if (checkMimesType(file?.type as TypeOfFile)) {
                    formData.append('file', file)
                    formData.append('description', file.name)
                    formData.append('isPublic', 'true')
                    formData.append('storagePath', 'markets')

                    addFileMutation.mutateAsync(formData)
                }
            }
        },
        [addFileMutation]
    )

    const uploadHandle = () => inputRef.current && inputRef.current.click()

    const deleteHandle = (imageId: string) => {
        setFiles((prevFiles) =>
            prevFiles.filter((file) => file?.id !== imageId)
        )
    }

    const changeHandle = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files
        if (
            file &&
            file.length > 0 &&
            checkMimesType(file?.[0]?.type as TypeOfFile)
        ) {
            setSelectedFile(file[0])
            const formData = new FormData()
            formData.append('file', file[0])
            formData.append('description', file[0].name)
            formData.append('isPublic', 'true')
            formData.append('storagePath', 'markets')
            addFileMutation.mutateAsync(formData)
            e.target.value = ''
        }
    }

    useEffect(() => {
        if (filesID?.length) {
            filesID(files)
        }
    }, [filesID, files])

    useEffect(() => {
        if (files?.length > 0) {
            onUpload(files)
        }
    }, [files])

    const dropZoneClasses = [
        'flex h-24 w-full flex-col items-center justify-center gap-1.5 rounded-lg border font-normal text-[#5F8D98] bg-white transition-all duration-200',
        dragActive
            ? 'border-2 border-blue-400 bg-blue-50 shadow-lg'
            : 'border border-dashed border-grayscale-300',
    ].join(' ')

    if (renderFile && files && files?.[0])
        return (
            <>
                {renderFile({ file: files[0], onUpdate: uploadHandle })}
                <input
                    id={id}
                    ref={inputRef}
                    type="file"
                    className="hidden"
                    onChange={changeHandle}
                    accept="*/*"
                    {...rest}
                />
            </>
        )

    return (
        <div className="relative flex flex-col gap-1.5">
            <label
                htmlFor={id}
                className="text-sm font-medium text-grayscale-700"
            >
                {label}
            </label>

            {files.length === 0 && (
                <div
                    className={cn(dropZoneClasses, error && 'border-error-600')}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={uploadHandle}
                >
                    {addFileMutation.isPending ? (
                        <div className="grid grid-cols-12 gap-8 overflow-hidden opacity-75">
                            <Loading
                                className="col-span-3 h-20 w-20 rounded-full"
                                type="skeleton"
                            />
                            <div className="col-span-8 flex flex-col justify-around gap-4">
                                <div className="flex flex-row justify-start gap-4">
                                    <Loading
                                        className="h-8 w-full rounded-xl"
                                        type="skeleton"
                                    />
                                    <Loading
                                        className="h-8 w-8 rounded-full"
                                        type="skeleton"
                                    />
                                </div>
                                <Loading
                                    className="h-3 w-full rounded-xl"
                                    type="skeleton"
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center gap-1 px-6 py-4">
                            <Button
                                variant={'outline'}
                                className="w-fit px-2 py-2"
                            >
                                <UploadCloud />
                            </Button>
                            <p className="font-normal text-primary-600">
                                {dragActive
                                    ? 'Drop the file'
                                    : 'Click or drag the file'}
                            </p>

                            <p className="text-xs text-grayscale-800">
                                SVG, PNG, JPG or GIF (max. 800x400px)
                            </p>
                        </div>
                    )}
                </div>
            )}

            <input
                id={id}
                ref={inputRef}
                type="file"
                className="hidden"
                onChange={changeHandle}
                accept="*/*"
                {...rest}
            />

            {files && files.length > 0 && (
                <div className="flex flex-col gap-2">
                    {files.map((file) => (
                        <div
                            key={file?.id}
                            className="overflow-hidden rounded-lg border border-gray-200 bg-gray-50"
                        >
                            <div className="flex items-center gap-6 p-4">
                                {file?.mimeType?.startsWith('image/') ? (
                                     <Image
                   loading="lazy"
                                        src={file.link}
                                        alt=""
                                        width={60}
                                        height={60}
                                        className="h-16 w-16 rounded-lg object-cover"
                                    />
                                ) : (
                                    <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-blue-100">
                                        <span className="text-lg font-semibold text-blue-600">
                                            {file?.mimeType
                                                ?.split('/')[1]
                                                ?.toUpperCase() || 'FILE'}
                                        </span>
                                    </div>
                                )}
                                <div className="flex-1">
                                    <p className="max-w-60 truncate text-lg font-medium text-gray-900">
                                        {file?.name}
                                    </p>
                                    <p className="flex flex-row justify-start gap-2 text-base text-gray-500">
                                        <span>
                                            {file?.size
                                                ? Number(
                                                      (
                                                          Number(file?.size) /
                                                          1048576
                                                      )?.toFixed(3)
                                                  )
                                                : 0}{' '}
                                            MB
                                        </span>

                                        {addFileMutation.isPending
                                            ? 'در حال آپلود...'
                                            : 'آپلود شده'}
                                    </p>
                                </div>
                                <Button
                                    type="button"
                                    className="absolute end-2 top-12 flex h-8 w-8 items-center justify-center rounded-full bg-red-100 p-0 transition-colors hover:bg-red-200"
                                    onClick={() => deleteHandle(file?.id)}
                                >
                                    <Trash size="20" className="text-red-600" />
                                </Button>
                            </div>
                            <div className="px-4 pb-4">
                                <div className="h-2 w-full rounded-full bg-gray-200">
                                    <div
                                        className="h-2 rounded-full bg-blue-600 transition-all duration-300"
                                        style={{
                                            width: addFileMutation.isPending
                                                ? '50%'
                                                : '100%',
                                        }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {error && (
                <span className="absolute -bottom-5 text-red-500">{error}</span>
            )}
        </div>
    )
}
