import { Response } from "express";
import { BadRequestError, ConflictError, ErrorCode, ErrorMessage, ErrorResponseStatus, ForbiddenError, InternalServerError, Lang, NotFoundError, UnauthorizedError } from "../errors/error.response";

class ResponseError {
    private send(res: Response, error: ErrorMessage) {
        return res.status(error.http_status || ErrorResponseStatus.INTERNAL_SERVER_ERROR).json({
            code: error.status_code,
            message: error.message,
            status: false,
            data: null,
        });
    }

    // 400
    badRequest(res: Response, code: ErrorCode = ErrorCode.ERR_BAD_REQUEST, message?: string, lang: Lang = "vi") {
        return this.send(res, new BadRequestError(code, message, lang));
    }

    // 401
    unauthorized(res: Response, code: ErrorCode = ErrorCode.ERR_UNAUTHORIZED, message?: string, lang: Lang = "vi") {
        return this.send(res, new UnauthorizedError(code, message, lang));
    }

    // 403
    forbidden(res: Response, code: ErrorCode = ErrorCode.ERR_FORBIDDEN, message?: string, lang: Lang = "vi") {
        return this.send(res, new ForbiddenError(code, message, lang));
    }

    // 404
    notFound(res: Response, code: ErrorCode = ErrorCode.ERR_NOT_FOUND, message?: string, lang: Lang = "vi") {
        return this.send(res, new NotFoundError(code, message, lang));
    }

    // 409
    conflict(res: Response, code: ErrorCode = ErrorCode.ERR_CONFLICT, message?: string, lang: Lang = "vi") {
        return this.send(res, new ConflictError(code, message, lang));
    }

    // 500
    internal(res: Response, code: ErrorCode = ErrorCode.ERR_INTERNAL_SERVER_ERROR, message?: string, lang: Lang = "vi") {
        return this.send(res, new InternalServerError(code, message, lang));
    }

    // Fallback cho catch block
    fromError(res: Response, error: unknown) {
        if (error instanceof ErrorMessage) {
            return this.send(res, error);
        }
        return this.send(res, new InternalServerError());
    }
}

export default new ResponseError();