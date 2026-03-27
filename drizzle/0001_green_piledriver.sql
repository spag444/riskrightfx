ALTER TABLE `users` ADD `stripeCustomerId` varchar(64);--> statement-breakpoint
ALTER TABLE `users` ADD `stripePaymentIntentId` varchar(64);--> statement-breakpoint
ALTER TABLE `users` ADD `hasCourseAccess` boolean DEFAULT false NOT NULL;