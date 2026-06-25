import { ErrorCode } from "./error-code";

export const ViMessages: Record<ErrorCode, string> = {
    [ErrorCode.ERR_UNKNOWN]: "Lỗi không xác định",
    [ErrorCode.ERR_FORBIDDEN]: "Không có quyền truy cập",
    [ErrorCode.ERR_NOT_FOUND]: "Không tìm thấy tài nguyên",
    [ErrorCode.ERR_BAD_REQUEST]: "Yêu cầu không hợp lệ",
    [ErrorCode.ERR_INTERNAL_SERVER_ERROR]: "Lỗi hệ thống",
    [ErrorCode.ERR_UNAUTHORIZED]: "Chưa xác thực",
    [ErrorCode.ERR_CONFLICT]: "Dữ liệu xung đột",
    [ErrorCode.ERR_NOT_IS_ACC_PREMIUM]: "Tài khoản không phải premium",
    [ErrorCode.ERR_CAN_NOT_DECODE_TOKEN]: "Không thể giải mã token",
    [ErrorCode.ERR_BUILD_FACEBOOK_MSG]: "Build tin nhắn từ facebook sang msg tiêu chuẩn lỗi",
};

export const EnMessages: Record<ErrorCode, string> = {
    [ErrorCode.ERR_UNKNOWN]: "Unknown error",
    [ErrorCode.ERR_FORBIDDEN]: "Forbidden",
    [ErrorCode.ERR_NOT_FOUND]: "Resource not found",
    [ErrorCode.ERR_BAD_REQUEST]: "Bad request",
    [ErrorCode.ERR_INTERNAL_SERVER_ERROR]: "Internal server error",
    [ErrorCode.ERR_UNAUTHORIZED]: "Unauthorized",
    [ErrorCode.ERR_CONFLICT]: "Conflict",
    [ErrorCode.ERR_NOT_IS_ACC_PREMIUM]: "Account is not premium",
    [ErrorCode.ERR_CAN_NOT_DECODE_TOKEN]: "Can't decode token",
    [ErrorCode.ERR_BUILD_FACEBOOK_MSG]: "Build facebook msg error",
};