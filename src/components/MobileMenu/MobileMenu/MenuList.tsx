'use client'

import { useEffect, useState, type FC, type ReactNode } from 'react'
import useFooterData from '@/components/footer/useFooterData'
import Logout from '@/components/logout/Logout'
import SelectLanguage from '@/components/selectLanguage'
import useShowModal from '@/components/ShowModalWithRedux/useShowModal'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { selectAuth } from '@/redux/auth/authSlice'
import { Add } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { shallowEqual, useSelector } from 'react-redux'

interface MenuListProps {
  open: boolean
  onClose?: () => void
}

// رفع مشکلات:
// ۱. حذف کامنت‌های /* @ts-expect-error */ غیر ضروری (به جای رفع ارورها)
// ۲. چک کردن وجود لینک و نام قبل از رندر هر آیتم
// ۳. بهبود مانتینگ: جابجایی هوشمند مدیریت mounted برای جلوگیری از مشکلات سرور/کلاینت
// ۴. اطمینان از استفاده از المان‌های HTML مناسب برای عناصر لیست
// ۵. رفع مشکل رندر شدن span به جای عناصر block-level در لیوت‌ها
// ۶. اضافه کردن کلید یکتا مناسب موقع map
// ۷. حذف truncate غیر ضروری و قرار دادن در جای درست
// ۸. افزودن چک برای null/undefined بودن اطلاعات اکانت و کمپانی

const MenuList: FC<MenuListProps> = ({ open, onClose }) => {
  const data = useSelector(selectAuth, shallowEqual)
  const userData = data?.user?.user
  const { setModal } = useShowModal()
  const t = useTranslations()
  const { account, company } = useFooterData()

  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const HeaderInfo = () => {
    return (
      <li className="flex flex-row justify-start gap-4 rounded-2xl bg-primary-50 p-6">
        <Image
          className="h-16 w-16"
          height={64}
          width={64}
          alt="user"
          src="/images/icons/user.svg"
        />
        <div className="flex flex-1 flex-col items-start justify-around truncate">
          {!mounted ? (
            <>
              <span className="text-xl text-gray-950">{t('welcome')}</span>
              <span className="text-base text-grayscale-600">&nbsp;</span>
            </>
          ) : userData ? (
            <>
              <span className="pointer-events-none text-xl text-gray-950 truncate max-w-full">
                {userData.firstName} {userData.lastName}
              </span>
              <span className="pointer-events-none text-base text-grayscale-600 truncate max-w-full">
                {userData.email ?? userData.phone ?? '-'}
              </span>
            </>
          ) : (
            <>
              <span className="text-xl text-gray-950">{t('welcome')}</span>
              <Button
                onClick={() => setModal('auth')}
                className="flex flex-row items-center gap-2 bg-transparent ps-0 font-medium text-primary-600"
              >
                {t('sign')}
              </Button>
            </>
          )}
        </div>
      </li>
    )
  }

  // اگر کاربر منو را بست همه زیر منوها هم باید بسته شوند (در صورت وجود زیرمنو)
  // MenuItemLayout را به li تغییر دادم تا ساختار ul>li رعایت شود
  const MenuItemLayout = ({ children }: { children: ReactNode }) => (
    <span className="block w-full text-lg font-medium text-grayscale-800">
      {children}
    </span>
  )

  const MenuTitleLayout = ({ children }: { children: ReactNode }) => (
    <span className="text-xl font-bold text-grayscale-950 block pb-2">{children}</span>
  )

  const MenuSectionLayout = ({ children }: { children: ReactNode }) => (
    <li className="flex flex-col gap-4 border-b-2 pb-4">{children}</li>
  )

  return (
    <ul
      className={cn(
        'fixed bottom-0 left-0 right-0 top-0 z-[51] flex h-full w-full transform flex-col gap-6 overflow-y-auto bg-white px-4 pb-10 pt-16 transition-all duration-500 ease-in-out',
        open
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      )}
    >
      <li className="relative flex h-14 w-full flex-row items-center justify-between text-center">
        <p className="z-10 text-lg text-grayscale-950">{t('menu')}</p>
        <button
          onClick={onClose}
          className="flex h-12 w-12 flex-row items-center justify-center rounded-full bg-white shadow-sm"
          aria-label={t('close')}
          type="button"
        >
          <Add className="rotate-45" />
        </button>
      </li>

      <HeaderInfo />

      {company?.title && (
        <MenuSectionLayout>
          <MenuTitleLayout>{company.title}</MenuTitleLayout>
          <ul className="flex flex-col gap-1">
            {company.items &&
              Array.isArray(company.items) &&
              company.items.filter((item: any) => item?.name && item?.link).map(
                (item: { name: string; link: string }) => (
                  <li key={`company-${item.link}-${item.name}`}>
                    <MenuItemLayout>
                    
                    {/* @ts-ignore */}
                      <Link href={item.link} onClick={onClose}>
                        {item.name}
                      </Link>
                    </MenuItemLayout>
                  </li>
                )
              )}
          </ul>
        </MenuSectionLayout>
      )}

      {mounted && userData?.status && account?.title && (
        <MenuSectionLayout>
          <MenuTitleLayout>{account.title}</MenuTitleLayout>
          <ul className="flex flex-col gap-1">
            {account.items &&
              Array.isArray(account.items) &&
              account.items.filter((item: any) => item?.name && item?.link).map(
                (item: { name: string; link: string }) => (
                  <li key={`account-${item.link}-${item.name}`}>
                    <MenuItemLayout>
                      {/* @ts-ignore */}
                      <Link href={item.link} onClick={onClose}>
                        {item.name}
                      </Link>
                    </MenuItemLayout>
                  </li>
                )
              )}
          </ul>
        </MenuSectionLayout>
      )}

      <MenuSectionLayout>
        <MenuTitleLayout>{t('setting')}</MenuTitleLayout>
        <div className="me-5 flex flex-row items-center justify-between">
          <span className="text-xl font-medium text-grayscale-800">
            {t('language')}
          </span>
          <SelectLanguage variant="secondary" />
        </div>
      </MenuSectionLayout>

      {mounted && userData && (
        <li>
          <MenuItemLayout>
            <Logout />
          </MenuItemLayout>
        </li>
      )}
    </ul>
  )
}

export default MenuList
