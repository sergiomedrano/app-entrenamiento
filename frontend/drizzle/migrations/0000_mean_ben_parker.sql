CREATE TABLE `ejercicios` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`rutina_id` integer NOT NULL,
	`nombre` text NOT NULL,
	`bloque` text NOT NULL,
	`orden` integer NOT NULL,
	FOREIGN KEY (`rutina_id`) REFERENCES `rutinas`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `rutinas` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`dia_semana` integer,
	`creado_en` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `series` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`ejercicio_id` integer NOT NULL,
	`numero_serie` integer NOT NULL,
	`repeticiones` integer NOT NULL,
	`peso` real NOT NULL,
	`completada` integer DEFAULT false,
	FOREIGN KEY (`ejercicio_id`) REFERENCES `ejercicios`(`id`) ON UPDATE no action ON DELETE cascade
);
