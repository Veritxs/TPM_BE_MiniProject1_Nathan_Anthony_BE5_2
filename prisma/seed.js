import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const tournamentsData = [
  {
    name: 'KopiKu Weekly #18',
    eventDate: '2026-12-06',
    format: 'Standard',
    standings: [
      { playerName: 'N', deckName: "N's Zoroark ex", playerAccount: 'n.harmonia@example.com', wins: 6, losses: 0, rank: 'Winner' },
      { playerName: 'Leon', deckName: 'Dragapult ex', playerAccount: 'leon@example.com', wins: 5, losses: 1, rank: 'Finalist' },
      { playerName: 'Cynthia', deckName: 'Basic Box', playerAccount: 'cynthia@example.com', wins: 4, losses: 2, rank: 'Top 4' },
      { playerName: 'Red', deckName: 'Mega Lucario ex', playerAccount: 'red@example.com', wins: 4, losses: 2, rank: 'Top 4' },
      { playerName: 'Blue', deckName: 'Alakazam (Powerful Hand)', playerAccount: 'blue@example.com', wins: 3, losses: 3, rank: 'Top 8' },
    ],
  },
  {
    name: 'KopiKu Weekly #17',
    eventDate: '2026-11-29',
    format: 'Standard',
    standings: [
      { playerName: 'Lance', deckName: 'Dragapult ex', playerAccount: 'lance@example.com', wins: 6, losses: 0, rank: 'Winner' },
      { playerName: 'Steven', deckName: 'Mega Excadrill ex', playerAccount: 'steven@example.com', wins: 5, losses: 1, rank: 'Finalist' },
      { playerName: 'Iris', deckName: 'Mega Rayquaza ex', playerAccount: 'iris@example.com', wins: 4, losses: 2, rank: 'Top 4' },
      { playerName: 'Diantha', deckName: 'Slowking (Seek Inspiration)', playerAccount: 'diantha@example.com', wins: 4, losses: 2, rank: 'Top 4' },
      { playerName: 'Wallace', deckName: 'Crustle (Mysterious Rock Inn)', playerAccount: 'wallace@example.com', wins: 3, losses: 3, rank: 'Top 8' },
    ],
  },
  {
    name: 'KopiKu Weekly #16',
    eventDate: '2026-11-22',
    format: 'Standard',
    standings: [
      { playerName: 'Arven', deckName: 'Festival Lead', playerAccount: 'arven@example.com', wins: 6, losses: 0, rank: 'Winner' },
      { playerName: 'Nemona', deckName: 'Basic Box', playerAccount: 'nemona@example.com', wins: 5, losses: 1, rank: 'Finalist' },
      { playerName: 'Penny', deckName: "Dhelmise (Hide n' Sneak)", playerAccount: 'penny@example.com', wins: 4, losses: 2, rank: 'Top 4' },
      { playerName: 'Iono', deckName: 'Mega Lopunny ex', playerAccount: 'iono@example.com', wins: 4, losses: 2, rank: 'Top 4' },
      { playerName: 'Larry', deckName: 'Talonflame Dusknoir', playerAccount: 'larry@example.com', wins: 2, losses: 4, rank: 'Peserta' },
    ],
  },
  {
    name: 'KopiKu Weekly #15',
    eventDate: '2026-11-15',
    format: 'Standard',
    standings: [
      { playerName: 'Kieran', deckName: 'Hydrapple ex', playerAccount: 'kieran@example.com', wins: 6, losses: 0, rank: 'Winner' },
      { playerName: 'Giovanni', deckName: "Rocket's Honchkrow", playerAccount: 'giovanni@example.com', wins: 5, losses: 1, rank: 'Finalist' },
      { playerName: 'Carmine', deckName: 'Mega Sharpedo ex', playerAccount: 'carmine@example.com', wins: 4, losses: 2, rank: 'Top 4' },
      { playerName: 'Alder', deckName: "N's Zoroark ex", playerAccount: 'alder@example.com', wins: 3, losses: 3, rank: 'Top 8' },
      { playerName: 'Marnie', deckName: 'Festival Lead', playerAccount: 'marnie@example.com', wins: 2, losses: 4, rank: 'Peserta' },
    ],
  },
];

async function main() {
  await prisma.standing.deleteMany();
  await prisma.tournament.deleteMany();
  await prisma.$executeRaw`ALTER TABLE Standing AUTO_INCREMENT = 1`;
  await prisma.$executeRaw`ALTER TABLE Tournament AUTO_INCREMENT = 1`;

  for (const item of tournamentsData) {
    const { standings, ...tournamentFields } = item;
    await prisma.tournament.create({
      data: {
        ...tournamentFields,
        standings: {
          create: standings,
        },
      },
    });
  }

  const tournamentCount = await prisma.tournament.count();
  const standingCount = await prisma.standing.count();
  console.log(`Seeded ${tournamentCount} tournaments and ${standingCount} standings.`);
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
