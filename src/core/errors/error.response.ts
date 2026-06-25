import { ErrorCode } from "../../constants/error/error-code";
import { EnMessages, ViMessages } from "../../constants/error/messages";

export type Lang = "vi" | "en";

const ErrorResponseStatus = {
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    BAD_REQUEST: 400,
    INTERNAL_SERVER_ERROR: 500,
    UNAUTHORIZED: 401,
    CONFLICT: 409,
};

// Base Error Class — mặc định code là ERR_UNKNOWN nếu dùng trực tiếp
class ErrorMessage extends Error {
    http_status: number;   // dùng cho res.status()
    status_code: ErrorCode; // mã lỗi nghiệp vụ, trả trong body
    status: boolean;

    constructor(
        code: ErrorCode = ErrorCode.ERR_UNKNOWN,
        http_status: number = 500,
        overrideMessage?: string,
        lang: Lang = "vi"
    ) {
        const messageMap = lang === "vi" ? ViMessages : EnMessages;
        const message = overrideMessage ?? messageMap[code] ?? "Unknown error";

        super(message);
        this.http_status = http_status;
        this.status_code = code;   
        this.status = false;
        this.name = "ErrorMessage";
    }
}


// Mỗi subclass có code mặc định RIÊNG, không phải ERR_UNKNOWN
class ForbiddenError extends ErrorMessage {
    constructor(code: ErrorCode = ErrorCode.ERR_FORBIDDEN, overrideMessage?: string, lang: Lang = "vi") {
        super( code, ErrorResponseStatus.FORBIDDEN, overrideMessage, lang);
        this.name = "ForbiddenError";
    }
}

class NotFoundError extends ErrorMessage {
    constructor(code: ErrorCode = ErrorCode.ERR_NOT_FOUND, overrideMessage?: string, lang: Lang = "vi") {
        super( code, ErrorResponseStatus.NOT_FOUND, overrideMessage, lang);
        this.name = "NotFoundError";
    }
}

class BadRequestError extends ErrorMessage {
    constructor(code: ErrorCode = ErrorCode.ERR_BAD_REQUEST, overrideMessage?: string, lang: Lang = "vi") {
        super( code, ErrorResponseStatus.BAD_REQUEST, overrideMessage, lang);
        this.name = "BadRequestError";
    }
}

class InternalServerError extends ErrorMessage {
    constructor(code: ErrorCode = ErrorCode.ERR_INTERNAL_SERVER_ERROR, overrideMessage?: string, lang: Lang = "vi") {
        super( code, ErrorResponseStatus.INTERNAL_SERVER_ERROR, overrideMessage, lang);
        this.name = "InternalServerError";
    }
}

class UnauthorizedError extends ErrorMessage {
    constructor(code: ErrorCode = ErrorCode.ERR_UNAUTHORIZED, overrideMessage?: string, lang: Lang = "vi") {
        super( code, ErrorResponseStatus.UNAUTHORIZED, overrideMessage, lang);
        this.name = "UnauthorizedError";
    }
}

class ConflictError extends ErrorMessage {
    constructor(code: ErrorCode = ErrorCode.ERR_CONFLICT, overrideMessage?: string, lang: Lang = "vi") {
        super( code, ErrorResponseStatus.CONFLICT, overrideMessage, lang);
        this.name = "ConflictError";
    }
}

export {
    ErrorMessage,
    ForbiddenError,
    NotFoundError,
    BadRequestError,
    InternalServerError,
    UnauthorizedError,
    ConflictError,
    ErrorResponseStatus,
    ErrorCode,
};