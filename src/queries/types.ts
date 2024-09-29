type Message = {
    value: string;
};

export type Response<T> = {
    success: true | false;
    result?: T;
    pagination: {
        total: number;
        currentPage: number;
    };
    error?: {
        code: number;
        httpCode: number;
        message: Message;
    };
    snackbar?: {
        type: string;
        message: Message;
    };
};
