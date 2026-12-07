ALTER TABLE "tracks" ADD COLUMN "kind" text DEFAULT 'music' NOT NULL;--> statement-breakpoint
CREATE INDEX "track_kind" ON "tracks" USING btree ("kind","is_published","created_at");