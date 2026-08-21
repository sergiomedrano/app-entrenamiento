CREATE TABLE `catalogo_ejercicios` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`bloque_predeterminado` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `catalogo_ejercicios_nombre_unique` ON `catalogo_ejercicios` (`nombre`);