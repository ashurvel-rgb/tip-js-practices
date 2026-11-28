import test from 'node:test';
import assert from 'node:assert/strict';
import { createPostgresStore } from '../../src/store.js';
test('вариант 5: client освобождается даже при ошибке ROLLBACK', async () => {
  let releases = 0;
  const client = {
    async query(sql) {
      if (sql === 'ROLLBACK') {
        throw new Error('rollback failed');
      }
      if (sql.startsWith('DELETE')) {
        throw new Error('delete failed');
      }
      return { rows: [] };
    },
    release() {
      releases += 1;
    },
  };
  const pool = {
    query() {},
    async connect() {
      return client;
    },
  };
  await assert.rejects(createPostgresStore(pool).reset(), /rollback failed/);
  assert.equal(releases, 1);
});
