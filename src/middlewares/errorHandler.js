import { Prisma } from '@prisma/client';
import { AppError } from '../utils/response.js';

export const notFoundHandler = (req, _res, next) => {
  next(new AppError(404, `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan.`));
};

export const errorHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    const body = {
      success: false,
      message: err.message,
    };
    if (err.details) {
      body.errors = err.details;
    }
    return res.status(err.statusCode).json(body);
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Format JSON pada request body tidak valid.',
    });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      return res.status(400).json({
        success: false,
        message: 'Data dengan nilai unik tersebut sudah terdaftar.',
      });
    }

    if (err.code === 'P2003') {
      return res.status(400).json({
        success: false,
        message: 'Referensi relasi data (foreign key) tidak ditemukan.',
      });
    }

    if (err.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: 'Data yang diminta tidak ditemukan.',
      });
    }
  }

  console.error(err);
  return res.status(500).json({
    success: false,
    message: 'Terjadi kesalahan pada server.',
  });
};
