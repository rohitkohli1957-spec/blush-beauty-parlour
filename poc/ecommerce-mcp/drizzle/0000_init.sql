CREATE TABLE carts (id TEXT PRIMARY KEY NOT NULL, items TEXT NOT NULL DEFAULT '{}', state TEXT NOT NULL DEFAULT 'open' CHECK(state IN ('open','ordered')), version INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE orders (id TEXT PRIMARY KEY NOT NULL, cart_id TEXT NOT NULL UNIQUE REFERENCES carts(id), snapshot TEXT NOT NULL, total_paise INTEGER NOT NULL CHECK(total_paise >= 0), created_at TEXT NOT NULL);
