import { Locale } from '@/i18n/routing'

type ToastMessage = {
    [K in Locale]: {
        title: string
        description: string
    }
}

export const toastMessage: ToastMessage = {
    'fa-AF': {
        title: 'ایمیل شما با موفقیت به‌روزرسانی شد!',
        description:
            'اطلاعات شخصی شما با موفقیت به‌روزرسانی شد. همه تغییرات ذخیره شدند و نمایه شما اکنون به‌روز است. در هر زمان می‌توانید آن را بررسی یا تنظیمات بیشتری انجام دهید.',
    },
    ps: {
        title: 'ستاسو برېښنالیک په بریالیتوب سره تازه شو!',
        description:
            'ستاسو شخصي معلومات په بریالیتوب سره تازه شول. ټول بدلونونه خوندي شول او ستاسو پروفایل اوس تازه دی. تاسو کولای شئ هر وخت یې بیا وګورئ یا نور تنظیمات ترسره کړئ.',
    },
    en: {
        title: 'Your email has been successfully updated!',
        description:
            'Your personal information has been successfully updated. All changes have been saved and your profile is now up to date. You can review it or make further adjustments at any time.',
    },
}
