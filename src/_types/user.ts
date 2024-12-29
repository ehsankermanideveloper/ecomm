import { NotificationType } from "./notification";

export type InitUserDataType = {
  user: {
    firstName: string
    lastName: string
    birthDate: string
    phone: string
    email: string
    status: number
    avatarUrl: string | null
    roleId: string
    hasPassword: boolean
}
dateTime: string
isLoggedIn: boolean
notification: NotificationType
order: {
    count: 0
}
review: {
    count: 0
}
permissions: [
    'ROLE_CREATE',
    'ROLE_READ_SINGLE',
    'ROLE_PERMISSION_DELETE',
    'ROLE_PERMISSION_CREATE',
    'BRAND_ATTACHMENT_ADD',
    'PERMISSION_UPDATE_STATUS',
    'BRAND_READ_SINGLE',
    'BRAND_CREATE',
    'FIELD_UPDATE',
    'CATEGORY_UPDATE',
    'CATEGORY_DELETE',
    'CATEGORY_UPDATE_FEATURED',
    'CATEGORY_READ_SINGLE',
    'FIELD_READ_ALL',
    'FIELD_READ_SINGLE',
    'PRODUCT_READ_SINGLE',
    'PRODUCT_READ_FILTERED',
    'PRODUCT_CREATE',
    'BRAND_ATTACHMENT_ADD',
    'CATEGORY_UPDATE',
    'FIELD_UPDATE',
    'PRODUCT_READ_FILTERED',
    'ROLE_READ_SINGLE',
    'BRAND_CREATE',
    'CATEGORY_UPDATE',
    'ROLE_CREATE',
    'ROLE_PERMISSION_CREATE',
    'PERMISSION_READ_ALL',
    'REVIEW_READ_ALL',
    'BRAND_READ_ALL',
    'CATEGORY_READ_ALL',
    'BRAND_READ_SINGLE',
    'CATEGORY_DELETE',
    'PRODUCT_INSTANCE_UPDATE',
    'ROLE_READ_SINGLE',
    'ROLE_READ_ALL',
    'PERMISSION_UPDATE_STATUS',
    'PRODUCT_READ_ALL',
    'PRODUCT_READ_SINGLE',
    'PRODUCT_READ_FILTERED',
    'PRODUCT_CREATE',
    'PRODUCT_UPDATE',
    'PRODUCT_DELETE',
    'PRODUCT_GALLERY_REMOVE',
    'PRODUCT_GALLERY_ADD',
    'IN_APP_NOTIFICATION_READ_ALL',
    'ROLE_READ_ALL',
    'ROLE_READ_SINGLE',
    'ROLE_CREATE',
    'IN_APP_NOTIFICATION_READ_ALL',
    'ROLE_READ_SINGLE',
    'IN_APP_NOTIFICATION_READ_ALL',
    'IN_APP_NOTIFICATION_READ_ALL',
]

  };
  
  export type LargeUserDataResult = {
    firstName: string;
    serialId: string;
    lastName: string;
    birthDate: string;
    phone: string;
    email: string;
    verifiedEmail: 0;
    idNumber: string;
    verifiedIdNumber: 0;
    verifiedPhone: 0;
    status: 0;
    suspendReason: string;
    suspendReasonTitle: string;
    avatarUrl: string;
    roleId: string;
    hasPassword: boolean;
  };
  