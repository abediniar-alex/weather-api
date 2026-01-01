import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';

export const validate =
    (
        schema: ZodSchema<{
            body?: unknown;
            params?: unknown;
            query?: unknown;
        }>,
    ) =>
        (req: Request, res: Response, next: NextFunction): void => {
            try {
                schema.parse({
                    body: req.body,
                    params: req.params,
                    query: req.query,
                });

                next();
            } catch (error) {
                if (error instanceof ZodError) {
                    res.status(400).json({
                        message: 'Validation failed',
                        errors: error.errors.map((err) => ({
                            path: err.path.join('.'),
                            message: err.message,
                        })),
                    });
                    return;
                }

                next(error);
            }
        };
