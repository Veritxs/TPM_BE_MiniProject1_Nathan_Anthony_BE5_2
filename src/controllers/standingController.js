import prisma from '../utils/prismaClient.js';
import { AppError, sendSuccess } from '../utils/response.js';

const tournamentSelect = {
  id: true,
  name: true,
  eventDate: true,
  format: true,
};

export const getAllStandings = async (req, res, next) => {
  try {
    const where = {};

    if (req.query.tournamentId) {
      const tournamentId = Number(req.query.tournamentId);
      if (!Number.isInteger(tournamentId) || tournamentId <= 0) {
        throw new AppError(400, 'Parameter tournamentId harus berupa bilangan bulat positif.');
      }
      where.tournamentId = tournamentId;
    }

    if (req.query.search && req.query.search.trim()) {
      const keyword = req.query.search.trim();
      where.OR = [
        { playerName: { contains: keyword } },
        { deckName: { contains: keyword } },
        { playerAccount: { contains: keyword } },
        { rank: { contains: keyword } },
      ];
    }

    const standings = await prisma.standing.findMany({
      where,
      orderBy: [
        { tournament: { eventDate: 'desc' } },
        { wins: 'desc' },
        { losses: 'asc' },
        { id: 'asc' },
      ],
      include: {
        tournament: {
          select: tournamentSelect,
        },
      },
    });

    return sendSuccess(res, 200, 'Daftar standing berhasil diambil.', standings);
  } catch (error) {
    return next(error);
  }
};

export const getStandingById = async (req, res, next) => {
  try {
    const standing = await prisma.standing.findUnique({
      where: { id: req.parsedId },
      include: {
        tournament: {
          select: tournamentSelect,
        },
      },
    });

    if (!standing) {
      throw new AppError(404, 'Data standing tidak ditemukan.');
    }

    return sendSuccess(res, 200, 'Detail standing berhasil diambil.', standing);
  } catch (error) {
    return next(error);
  }
};

export const createStanding = async (req, res, next) => {
  try {
    if (req.validatedBody.tournamentId !== undefined) {
      const tournament = await prisma.tournament.findUnique({
        where: { id: req.validatedBody.tournamentId },
      });

      if (!tournament) {
        throw new AppError(404, 'Turnamen tujuan tidak ditemukan.');
      }
    }

    const standing = await prisma.standing.create({
      data: req.validatedBody,
      include: {
        tournament: {
          select: tournamentSelect,
        },
      },
    });

    return sendSuccess(res, 201, 'Standing berhasil ditambahkan.', standing);
  } catch (error) {
    return next(error);
  }
};

export const updateStanding = async (req, res, next) => {
  try {
    const existing = await prisma.standing.findUnique({
      where: { id: req.parsedId },
    });

    if (!existing) {
      throw new AppError(404, 'Data standing tidak ditemukan.');
    }

    if (req.validatedBody.tournamentId !== undefined) {
      const tournament = await prisma.tournament.findUnique({
        where: { id: req.validatedBody.tournamentId },
      });

      if (!tournament) {
        throw new AppError(404, 'Turnamen tujuan tidak ditemukan.');
      }
    }

    const updated = await prisma.standing.update({
      where: { id: req.parsedId },
      data: req.validatedBody,
      include: {
        tournament: {
          select: tournamentSelect,
        },
      },
    });

    return sendSuccess(res, 200, 'Standing berhasil diperbarui.', updated);
  } catch (error) {
    return next(error);
  }
};

export const deleteStanding = async (req, res, next) => {
  try {
    const existing = await prisma.standing.findUnique({
      where: { id: req.parsedId },
    });

    if (!existing) {
      throw new AppError(404, 'Data standing tidak ditemukan.');
    }

    await prisma.standing.delete({
      where: { id: req.parsedId },
    });

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};
