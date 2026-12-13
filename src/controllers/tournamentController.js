import prisma from '../utils/prismaClient.js';
import { AppError, sendSuccess } from '../utils/response.js';

export const getAllTournaments = async (_req, res, next) => {
  try {
    const tournaments = await prisma.tournament.findMany({
      orderBy: [{ eventDate: 'desc' }, { id: 'desc' }],
      include: {
        _count: {
          select: { standings: true },
        },
      },
    });
    return sendSuccess(res, 200, 'Daftar turnamen berhasil diambil.', tournaments);
  } catch (error) {
    return next(error);
  }
};

export const getTournamentById = async (req, res, next) => {
  try {
    const tournament = await prisma.tournament.findUnique({
      where: { id: req.parsedId },
      include: {
        standings: {
          orderBy: [{ wins: 'desc' }, { losses: 'asc' }],
        },
      },
    });

    if (!tournament) {
      throw new AppError(404, 'Turnamen tidak ditemukan.');
    }

    return sendSuccess(res, 200, 'Detail turnamen berhasil diambil.', tournament);
  } catch (error) {
    return next(error);
  }
};

export const createTournament = async (req, res, next) => {
  try {
    const tournament = await prisma.tournament.create({
      data: req.validatedBody,
    });
    return sendSuccess(res, 201, 'Turnamen berhasil ditambahkan.', tournament);
  } catch (error) {
    return next(error);
  }
};

export const updateTournament = async (req, res, next) => {
  try {
    const existing = await prisma.tournament.findUnique({
      where: { id: req.parsedId },
    });

    if (!existing) {
      throw new AppError(404, 'Turnamen tidak ditemukan.');
    }

    const updated = await prisma.tournament.update({
      where: { id: req.parsedId },
      data: req.validatedBody,
    });

    return sendSuccess(res, 200, 'Turnamen berhasil diperbarui.', updated);
  } catch (error) {
    return next(error);
  }
};

export const deleteTournament = async (req, res, next) => {
  try {
    const existing = await prisma.tournament.findUnique({
      where: { id: req.parsedId },
    });

    if (!existing) {
      throw new AppError(404, 'Turnamen tidak ditemukan.');
    }

    await prisma.tournament.delete({
      where: { id: req.parsedId },
    });

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};
