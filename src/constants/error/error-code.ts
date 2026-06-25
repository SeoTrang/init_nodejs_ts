export enum ErrorCode {
    ERR_UNKNOWN = 0,

    // Code mặc định tương ứng từng loại lỗi HTTP
    ERR_FORBIDDEN = 100,
    ERR_NOT_FOUND = 101,
    ERR_BAD_REQUEST = 102,
    ERR_INTERNAL_SERVER_ERROR = 103,
    ERR_UNAUTHORIZED = 104,
    ERR_CONFLICT = 105,

    // Code nghiệp vụ cụ thể, ví dụ thêm sau này
    ERR_NOT_IS_ACC_PREMIUM = 1001,
    ERR_CAN_NOT_DECODE_TOKEN = 1002,

    // CÁC LỖI APP
    ERR_BUILD_FACEBOOK_MSG = 1003,

}