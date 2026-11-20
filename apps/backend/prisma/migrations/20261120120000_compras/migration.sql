-- CreateTable
CREATE TABLE "Compra" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL,
    "origen" TEXT NOT NULL DEFAULT 'manual',
    "responsable" TEXT,
    "proveedor" TEXT,
    "estado" TEXT NOT NULL DEFAULT 'registrada',
    "whatsappMessageId" TEXT,
    "createdById" TEXT,
    "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Compra_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CompraProducto" (
    "id" TEXT NOT NULL,
    "compraId" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "cantidad" DECIMAL(12,2) NOT NULL,
    "unidad" TEXT NOT NULL DEFAULT 'unidad',
    "precioUnitario" DECIMAL(12,2),
    "orden" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "CompraProducto_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Compra_codigo_key" ON "Compra"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "Compra_whatsappMessageId_key" ON "Compra"("whatsappMessageId");

-- CreateIndex
CREATE INDEX "Compra_fecha_idx" ON "Compra"("fecha");

-- CreateIndex
CREATE INDEX "Compra_origen_idx" ON "Compra"("origen");

-- CreateIndex
CREATE INDEX "Compra_proveedor_idx" ON "Compra"("proveedor");

-- CreateIndex
CREATE INDEX "Compra_deletedAt_idx" ON "Compra"("deletedAt");

-- CreateIndex
CREATE INDEX "CompraProducto_compraId_idx" ON "CompraProducto"("compraId");

-- AddForeignKey
ALTER TABLE "Compra" ADD CONSTRAINT "Compra_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CompraProducto" ADD CONSTRAINT "CompraProducto_compraId_fkey" FOREIGN KEY ("compraId") REFERENCES "Compra"("id") ON DELETE CASCADE ON UPDATE CASCADE;
