import { Response } from "express";

// Mã HTTP success chuẩn
const StatusCode = {
    OK: 200,
    CREATED: 201,
    ACCEPTED: 202,
    NO_CONTENT: 204,
} as const;

class ResponseSucess {
    // 200 - GET / cập nhật thành công, trả data
     ok<T>(res: Response, data: T | null = null, message = "Request success!") {
        return res.status(StatusCode.OK).json({
            code: "success",
            message,
            status: true,
            data,
        });
    }

    // 201 - Tạo mới thành công
     created<T>(res: Response, data: T | null = null, message = "Created successfully!") {
        return res.status(StatusCode.CREATED).json({
            code: "created",
            message,
            status: true,
            data,
        });
    }

    // 204 - Thành công, không có nội dung (vd: delete)
     noContent(res: Response) {
        return res.status(StatusCode.NO_CONTENT).send();
    }

    // 200 - Trả danh sách có phân trang
     paginated<T>(
        res: Response,
        data: T,
        recordTotal: number,
        recordFiltered: number,
        meta: any = null,
        message = "Request success!"
    ) {
        return res.status(StatusCode.OK).json({
            code: "success",
            message,
            status: true,
            recordTotal,
            recordFiltered,
            data,
            ...(meta ? { meta } : {}),
        });
    }
}

export default new ResponseSucess()
