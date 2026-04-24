'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import MonthlyChart from './components/MonthlyChart';

const INCOME_CATEGORY = '収入';

export default function HomePage() {
  const [records, setRecords] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState('all');

  useEffect(() => {
    const saved = localStorage.getItem('kakeibo');
    if (saved) setRecords(JSON.parse(saved));
  }, []);

  const monthOptions = Array.from(
    new Set(records.map((record) => String(record.date).slice(0, 7)))
  ).sort((a, b) => b.localeCompare(a));

  const filteredRecords =
    selectedMonth === 'all'
      ? records
      : records.filter((record) => String(record.date).slice(0, 7) === selectedMonth);

  const summaryRecords = filteredRecords;

  const totalIncome = summaryRecords
    .filter((r) => r.category === INCOME_CATEGORY)
    .reduce((sum, r) => sum + Number(r.amount || 0), 0);

  const totalExpense = summaryRecords
    .filter((r) => r.category !== INCOME_CATEGORY)
    .reduce((sum, r) => sum + Number(r.amount || 0), 0);

  const balance = totalIncome - totalExpense;

  const handleDelete = (id) => {
    const updated = records.filter((r) => r.id !== id);
    setRecords(updated);
    localStorage.setItem('kakeibo', JSON.stringify(updated));
  };

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>家計簿</h1>

      <div className={styles.summary}>
        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>収入合計</span>
          <span className={`${styles.summaryAmount} ${styles.income}`}>
            ¥{totalIncome.toLocaleString()}
          </span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>支出合計</span>
          <span className={`${styles.summaryAmount} ${styles.expense}`}>
            ¥{totalExpense.toLocaleString()}
          </span>
        </div>
        <div className={`${styles.summaryItem} ${styles.balanceItem}`}>
          <span className={styles.summaryLabel}>残高</span>
          <span className={`${styles.summaryAmount} ${balance >= 0 ? styles.income : styles.expense}`}>
            ¥{balance.toLocaleString()}
          </span>
        </div>
      </div>

      {records.length > 0 && (
        <div className={styles.chartCard}>
          <MonthlyChart records={records} />
        </div>
      )}

      <Link href="/add" className={styles.addButton}>
        ＋ 記録を追加
      </Link>

      {records.length > 0 && (
        <div className={styles.filterRow}>
          <label htmlFor="month-filter" className={styles.filterLabel}>
            月で絞り込み
          </label>
          <select
            id="month-filter"
            className={styles.monthSelect}
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            <option value="all">すべての月</option>
            {monthOptions.map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </select>
        </div>
      )}

      {records.length === 0 ? (
        <p className={styles.empty}>記録がありません。「記録を追加」から入力してください。</p>
      ) : filteredRecords.length === 0 ? (
        <p className={styles.empty}>選択した月の記録がありません。</p>
      ) : (
        <ul className={styles.list}>
          {[...filteredRecords].reverse().map((record) => (
            <li
              key={record.id}
              className={`${styles.listItem} ${record.category === INCOME_CATEGORY ? styles.incomeItem : styles.expenseItem}`}
            >
              <div className={styles.recordLeft}>
                <span className={styles.recordDate}>{record.date}</span>
                <span className={styles.recordCategory}>{record.category}</span>
                {record.memo && <span className={styles.recordMemo}>{record.memo}</span>}
              </div>
              <div className={styles.recordRight}>
                <span className={styles.recordAmount}>
                  {record.category === INCOME_CATEGORY ? '+' : '-'}¥{record.amount.toLocaleString()}
                </span>
                <button
                  className={styles.deleteButton}
                  onClick={() => handleDelete(record.id)}
                >
                  削除
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
