'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

const CATEGORIES = ['収入', '食費', '交通費', '娯楽', 'その他'];

export default function AddPage() {
  const router = useRouter();
  const today = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    date: today,
    category: '収入',
    amount: '',
    memo: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.amount || Number(form.amount) <= 0) return;

    const saved = localStorage.getItem('kakeibo');
    const records = saved ? JSON.parse(saved) : [];

    const newRecord = {
      id: crypto.randomUUID(),
      date: form.date,
      category: form.category,
      amount: Number(form.amount),
      memo: form.memo.trim(),
    };

    localStorage.setItem('kakeibo', JSON.stringify([...records, newRecord]));
    router.push('/');
  };

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>記録を追加</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="date">日付</label>
          <input
            id="date"
            name="date"
            type="date"
            className={styles.input}
            value={form.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="category">カテゴリ</label>
          <select
            id="category"
            name="category"
            className={styles.input}
            value={form.category}
            onChange={handleChange}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="amount">金額（円）</label>
          <input
            id="amount"
            name="amount"
            type="number"
            className={styles.input}
            placeholder="例: 3000"
            value={form.amount}
            onChange={handleChange}
            min="1"
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="memo">メモ（任意）</label>
          <input
            id="memo"
            name="memo"
            type="text"
            className={styles.input}
            placeholder="例: スーパーでの買い物"
            value={form.memo}
            onChange={handleChange}
          />
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.cancelButton} onClick={() => router.push('/')}>
            キャンセル
          </button>
          <button type="submit" className={styles.saveButton}>
            保存
          </button>
        </div>
      </form>
    </main>
  );
}
