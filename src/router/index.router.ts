import { Router, Request, Response, NextFunction } from "express";
import errorHandler from "../middlewares/error.middleware";
import { ForbiddenError, InternalServerError } from "../core/errors/error.response";

const AppRoute = (): Router => {
    const router = Router();

    router.use("/health", (req: Request, res: Response, next: NextFunction): void => {
        try {
            throw new ForbiddenError();
            res.status(200).json({ status: true });
        } catch (error) {
            next(error);
        }
    });

    // handle middleware
    router.use(errorHandler);

    return router;
};

export default AppRoute;
