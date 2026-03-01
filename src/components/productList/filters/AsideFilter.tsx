import { cn } from '@/lib/utils'
import { FC } from 'react'

interface IAsideFilter {
    className?: string
}

export const AsideFilter: FC<IAsideFilter> = ({ className }) => {
    return null
    return (
        <aside className={cn('sidebar hidden', className)}>
            <h2>فیلترها</h2>

            <form action="#" method="get">
                <fieldset>
                    <legend>فیلتر قیمت</legend>
                    <label htmlFor="price-range">محدوده قیمت:</label>
                    <input
                        type="range"
                        id="price-range"
                        name="price-range"
                        min="0"
                        max="100000"
                        step="1000"
                    />
                    <span>0</span> - <span>100000</span>
                </fieldset>

                <fieldset>
                    <legend>برند</legend>
                    <label htmlFor="brand">انتخاب برند:</label>
                    <select id="brand" name="brand">
                        <option value="brand1">برند 1</option>
                        <option value="brand2">برند 2</option>
                        <option value="brand3">برند 3</option>
                        <option value="brand4">برند 4</option>
                    </select>
                </fieldset>

                <fieldset>
                    <legend>نوع پره</legend>
                    <label htmlFor="fan-type">انتخاب نوع پره:</label>
                    <select id="fan-type" name="fan-type">
                        <option value="metal">فلزی</option>
                        <option value="plastic">پلاستیکی</option>
                        <option value="composite">ترکیبی</option>
                    </select>
                </fieldset>

                <fieldset>
                    <legend>جنس بدنه</legend>
                    <label htmlFor="body-material">انتخاب جنس بدنه:</label>
                    <select id="body-material" name="body-material">
                        <option value="steel">استیل</option>
                        <option value="plastic">پلاستیک</option>
                        <option value="aluminum">آلومینیوم</option>
                    </select>
                </fieldset>

                <fieldset>
                    <legend>منبع انرژی</legend>
                    <label htmlFor="energy-source">انتخاب منبع انرژی:</label>
                    <select id="energy-source" name="energy-source">
                        <option value="electric">برقی</option>
                        <option value="battery">باتری</option>
                        <option value="solar">خورشیدی</option>
                    </select>
                </fieldset>

                <fieldset>
                    <legend>فن</legend>
                    <label htmlFor="fan">انتخاب نوع فن:</label>
                    <select id="fan" name="fan">
                        <option value="cooling">خنک‌کننده</option>
                        <option value="heating">گرمایشی</option>
                        <option value="air-circulation">گردش هوا</option>
                    </select>
                </fieldset>

                <button type="submit">اعمال فیلترها</button>
            </form>
        </aside>
    )
}
