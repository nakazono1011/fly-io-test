CREATE TABLE "chats" (
	"id" text PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"createdAt" timestamp NOT NULL,
	"focusMode" text NOT NULL,
	"files" json DEFAULT '[]'::json
);
--> statement-breakpoint
CREATE TABLE "messages" (
	"id" serial PRIMARY KEY NOT NULL,
	"content" text NOT NULL,
	"chatId" text NOT NULL,
	"messageId" text NOT NULL,
	"type" text,
	"metadata" json
);
