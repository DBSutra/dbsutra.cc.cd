export type EngineCategory = 'all' | 'relational' | 'analytical' | 'keyvalue' | 'edge';

export type EngineId =
  | 'postgresql'
  | 'mysql'
  | 'mongodb'
  | 'clickhouse'
  | 'sqlite'
  | 'valkey'
  | 'redis'
  | 'turso';

export interface DatabaseEngineSpec {
  id: EngineId;
  name: string;
  shortName: string;
  category: Exclude<EngineCategory, 'all'>;
  categoryLabel: string;
  wireProtocol: string;
  rustCrate: string;
  poolMemoryMb: string;
  authModes: string;
  accentHex: string;
  summary: string;
  workbenchFeature: string;
  sampleLabel: string;
  sampleQuery: string[];
  sampleResultMeta: string;
}

export const ENGINE_CATEGORIES: { id: EngineCategory; label: string }[] = [
  { id: 'all', label: 'All Engines (8)' },
  { id: 'relational', label: 'Relational SQL' },
  { id: 'analytical', label: 'Analytical OLAP' },
  { id: 'keyvalue', label: 'Document & KV' },
  { id: 'edge', label: 'Embedded & Edge' },
];

export const DATABASE_ENGINES: DatabaseEngineSpec[] = [
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    shortName: 'Postgres',
    category: 'relational',
    categoryLabel: 'Relational SQL',
    wireProtocol: 'Native v3 Binary Wire + COPY Stream',
    rustCrate: 'sqlx-postgres · tokio-rustls',
    poolMemoryMb: '4.8 MB RSS',
    authModes: 'SCRAM-SHA-256 · mTLS · IAM · SSH Bastion',
    accentHex: '#5B7CFA',
    summary:
      'Stream 1M+ rows directly from libpq/v3 binary frames into GPU-virtualized tables with live EXPLAIN ANALYZE graphs and zero JSON coercion overhead.',
    workbenchFeature: 'Visual pg_stat_activity monitor, schema diff & PGVector inspector',
    sampleLabel: 'sql/prod-replica-eu.sql',
    sampleQuery: [
      'SELECT relname, n_live_tup, pg_size_pretty(pg_total_relation_size(relid))',
      'FROM pg_stat_user_tables',
      'ORDER BY pg_total_relation_size(relid) DESC LIMIT 25;',
    ],
    sampleResultMeta: '25 rows · 1.2 ms binary decode · Read-only lock active',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    shortName: 'MySQL',
    category: 'relational',
    categoryLabel: 'Relational SQL',
    wireProtocol: 'MySQL 8 Binary Protocol + Zstd',
    rustCrate: 'dbsutra-mysql · caching_sha2_password',
    poolMemoryMb: '4.1 MB RSS',
    authModes: 'caching_sha2 · mTLS · AWS RDS IAM · SSH',
    accentHex: '#38BDF8',
    summary:
      'Connects cleanly to MySQL 8, MariaDB, Vitess, and PlanetScale shards with InnoDB lock inspection, foreign-key ER graphs, and batched CSV/Parquet export.',
    workbenchFeature: 'Live InnoDB transaction inspector & online DDL preview',
    sampleLabel: 'sql/orders-shard-04.sql',
    sampleQuery: [
      'EXPLAIN ANALYZE SELECT o.id, o.total_cents, c.region',
      'FROM orders o FORCE INDEX (idx_created_region)',
      'JOIN customers c ON c.id = o.customer_id WHERE o.created_at >= NOW() - INTERVAL 1 DAY;',
    ],
    sampleResultMeta: '312k scanned · 3.4 ms execution · TLS 1.3 enforced',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    shortName: 'MongoDB',
    category: 'keyvalue',
    categoryLabel: 'Document Store',
    wireProtocol: 'OP_MSG BSON Zero-Copy Reader',
    rustCrate: 'dbsutra-bson · snappy / zstd',
    poolMemoryMb: '5.2 MB RSS',
    authModes: 'SCRAM-SHA-256 · X.509 · Atlas SRV · OIDC',
    accentHex: '#34D399',
    summary:
      'Walk deeply nested BSON documents in a hybrid collapsible tree or tabular projection without freezing the UI on multi-megabyte payloads.',
    workbenchFeature: 'Multi-stage aggregation pipeline builder & schema frequency profiler',
    sampleLabel: 'mql/events-agg.mql',
    sampleQuery: [
      'db.telemetry_events.aggregate([',
      '  { $match: { env: "prod", latency_ms: { $gt: 20 } } },',
      '  { $group: { _id: "$service", p99: { $percentile: { input: "$latency_ms", p: [0.99] } } } }',
      '])',
    ],
    sampleResultMeta: '14 collections · 2.1 ms BSON tree decode · Zero GC pause',
  },
  {
    id: 'clickhouse',
    name: 'ClickHouse',
    shortName: 'ClickHouse',
    category: 'analytical',
    categoryLabel: 'Analytical OLAP',
    wireProtocol: 'Native Block TCP + LZ4 Frame Stream',
    rustCrate: 'dbsutra-ch-native · lz4_flex',
    poolMemoryMb: '6.4 MB RSS',
    authModes: 'Mutual TLS · Bearer · HTTP/Native TCP',
    accentHex: '#FBBF24',
    summary:
      'Decodes columnar ClickHouse Native blocks in SIMD Rust chunks directly to GPUI canvases—browse billion-row MergeTree parts with real-time sparklines.',
    workbenchFeature: 'MergeTree part heatmaps, mutation tracker & Parquet streaming export',
    sampleLabel: 'sql/traces-olap.sql',
    sampleQuery: [
      'SELECT toStartOfMinute(ts) AS bucket, count(), quantileExact(0.99)(dur_us)',
      'FROM otel.spans_dist WHERE ts > now() - INTERVAL 30 MINUTE',
      'GROUP BY bucket ORDER BY bucket DESC;',
    ],
    sampleResultMeta: '18.4M rows/s compressed block stream · 6.4 MB buffer',
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    shortName: 'SQLite',
    category: 'edge',
    categoryLabel: 'Embedded Local DB',
    wireProtocol: 'Direct libsqlite3 FFI + WAL mmap',
    rustCrate: 'rusqlite · bundled-sqlcipher',
    poolMemoryMb: '1.9 MB RSS',
    authModes: 'SQLCipher AES-256 · OS File Permissions',
    accentHex: '#A78BFA',
    summary:
      'Inspect local `.db`, `.sqlite`, and AES-256 SQLCipher files directly via memory-mapped I/O with live WAL checkpoint monitoring and PRAGMA tuning.',
    workbenchFeature: 'Zero-copy blob hex viewer, FTS5 search & schema migration diff',
    sampleLabel: 'sqlite/local-state.db',
    sampleQuery: [
      'PRAGMA journal_mode = WAL;',
      'SELECT name, type, rootpage FROM sqlite_schema WHERE sql IS NOT NULL ORDER BY name;',
    ],
    sampleResultMeta: '0.18 ms local mmap read · SQLCipher AES-256 verified',
  },
  {
    id: 'valkey',
    name: 'Valkey',
    shortName: 'Valkey',
    category: 'keyvalue',
    categoryLabel: 'In-Memory Store',
    wireProtocol: 'RESP3 Pipelined Async Multiplexer',
    rustCrate: 'dbsutra-resp3 · cluster-aware',
    poolMemoryMb: '2.8 MB RSS',
    authModes: 'ACL v2 Users · mTLS · Sentinel / Cluster',
    accentHex: '#60A5FA',
    summary:
      'Built first-class for Linux Foundation Valkey 8 clusters: explore hash slots, inspect memory-usage trees with `SCAN` cursors, and stream pub/sub channels cleanly.',
    workbenchFeature: 'Cluster slot topology map & non-blocking prefix memory analyzer',
    sampleLabel: 'resp3/valkey-cluster.cmd',
    sampleQuery: [
      'SCAN 0 MATCH session:eu:* COUNT 500',
      'MEMORY USAGE session:eu:98142 SAMPLES 5',
      'CLUSTER SLOTS',
    ],
    sampleResultMeta: '16,384 slots mapped · 0.4 ms RESP3 RTT · Non-blocking SCAN',
  },
  {
    id: 'redis',
    name: 'Redis',
    shortName: 'Redis',
    category: 'keyvalue',
    categoryLabel: 'In-Memory Store',
    wireProtocol: 'RESP2 / RESP3 Multiplexed Sockets',
    rustCrate: 'dbsutra-resp3 · tokio-tls',
    poolMemoryMb: '2.7 MB RSS',
    authModes: 'Redis ACL · TLS · SSH Bastion',
    accentHex: '#F87171',
    summary:
      'Zero-flicker keyspace browser with structured JSON/MsgPack/Protobuf value decoders, sorted-set rank editors, and live `SLOWLOG` & Streams consumer monitors.',
    workbenchFeature: 'Interactive Stream XREAD viewer & Lua script dry-run sandbox',
    sampleLabel: 'resp3/cache-primary.cmd',
    sampleQuery: [
      'SLOWLOG GET 20',
      'XREVRANGE stream:orders + - COUNT 50',
      'CLIENT LIST TYPE NORMAL',
    ],
    sampleResultMeta: '0.35 ms multiplexed reply · Protobuf & JSON auto-decoded',
  },
  {
    id: 'turso',
    name: 'Turso / libSQL',
    shortName: 'Turso',
    category: 'edge',
    categoryLabel: 'Edge Distributed SQL',
    wireProtocol: 'Hrana WebSocket v3 + Embedded Replica',
    rustCrate: 'libsql-client · hrana-proto',
    poolMemoryMb: '3.1 MB RSS',
    authModes: 'Scoped JWT Tokens · Local Replica Sync · TLS',
    accentHex: '#2DD4BF',
    summary:
      'Connect seamlessly to remote Turso edge groups over Hrana v3 or inspect local embedded replicas with branch switching and instant replication frame lag stats.',
    workbenchFeature: 'Edge branch switcher & embedded replica frame-sync inspector',
    sampleLabel: 'libsql/edge-primary.sql',
    sampleQuery: [
      'SELECT id, slug, updated_at FROM workspaces',
      'WHERE region_affinity = "iad" ORDER BY updated_at DESC LIMIT 20;',
    ],
    sampleResultMeta: 'Hrana v3 multiplexed · Frame #48,912 synced · Scoped RO token',
  },
];

export function filterDatabaseEngines(category: EngineCategory): DatabaseEngineSpec[] {
  if (category === 'all') {
    return DATABASE_ENGINES;
  }
  return DATABASE_ENGINES.filter((engine) => engine.category === category);
}

export function getDatabaseEngineById(id: EngineId): DatabaseEngineSpec {
  return DATABASE_ENGINES.find((engine) => engine.id === id) || DATABASE_ENGINES[0];
}

export function computeDbOrbitalPose(params: {
  index: number;
  total: number;
  elapsed: number;
  morph: number;
  explode: number;
}): { x: number; y: number; z: number; scale: number } {
  const { index, total, elapsed, morph, explode } = params;
  const phase = (index / Math.max(total, 1)) * Math.PI * 2;
  const tilt = (index % 2 === 0 ? 1 : -1) * (0.42 + 0.14 * Math.sin(morph + index));
  const angle = phase + elapsed * (0.26 + (morph / 3) * 0.14);
  const radius = 1.56 + explode * 0.72 + Math.sin(elapsed * 0.9 + index * 1.4) * 0.14;

  const rawX = Math.cos(angle) * radius;
  const rawZ = Math.sin(angle) * radius;
  const rawY = Math.sin(angle * 1.5 + morph * 1.2 + index) * (0.48 + explode * 0.35);

  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);

  return {
    x: rawX,
    y: rawY * cosT - rawZ * sinT,
    z: rawY * sinT + rawZ * cosT,
    scale: 0.32 + 0.04 * Math.sin(elapsed * 2 + index),
  };
}

export interface HeroOrbitPlacement {
  engineId: EngineId;
  ringIndex: 0 | 1 | 2;
  angleRad: number;
  baseScale: number;
}

export const HERO_ORBIT_RINGS = [
  {
    ringIndex: 0 as const,
    radius: 1.92,
    scale: 1.0,
    tilt: [Math.PI * 0.4, 0.25, 0.14] as const,
    speed: 0.22,
    color: '#ffffff',
    opacity: 0.16,
  },
  {
    ringIndex: 1 as const,
    radius: 1.92,
    scale: 1.14,
    tilt: [-Math.PI * 0.34, 0.6, 0.2] as const,
    speed: -0.18,
    color: '#5b7cfa',
    opacity: 0.34,
  },
  {
    ringIndex: 2 as const,
    radius: 1.92,
    scale: 1.28,
    tilt: [Math.PI * 0.16, -0.4, 0.52] as const,
    speed: 0.15,
    color: '#34d399',
    opacity: 0.2,
  },
];

export function getHeroOrbitIconPlacements(): HeroOrbitPlacement[] {
  // Distribute all 8 DB engines evenly across the 3 tilted hero orbital rings (3 + 3 + 2)
  const assignments: { ringIndex: 0 | 1 | 2; slot: number; slotsOnRing: number }[] = [
    { ringIndex: 0, slot: 0, slotsOnRing: 3 },
    { ringIndex: 1, slot: 0, slotsOnRing: 3 },
    { ringIndex: 2, slot: 0, slotsOnRing: 2 },
    { ringIndex: 0, slot: 1, slotsOnRing: 3 },
    { ringIndex: 1, slot: 1, slotsOnRing: 3 },
    { ringIndex: 2, slot: 1, slotsOnRing: 2 },
    { ringIndex: 0, slot: 2, slotsOnRing: 3 },
    { ringIndex: 1, slot: 2, slotsOnRing: 3 },
  ];

  return DATABASE_ENGINES.map((engine, i) => {
    const a = assignments[i];
    const phaseOffset = a.ringIndex * 0.65;
    return {
      engineId: engine.id,
      ringIndex: a.ringIndex,
      angleRad: phaseOffset + (a.slot / a.slotsOnRing) * Math.PI * 2,
      baseScale: 0.26 / HERO_ORBIT_RINGS[a.ringIndex].scale,
    };
  });
}


