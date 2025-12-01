-- CreateTable
CREATE TABLE "controles" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "raca" TEXT NOT NULL,
    "idade" INTEGER NOT NULL,
    "peso" INTEGER NOT NULL,
    "proprietario" TEXT NOT NULL,
    "vacinado" TEXT NOT NULL,

    CONSTRAINT "controles_pkey" PRIMARY KEY ("id")
);
