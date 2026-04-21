'use client';
import { fetchUSersData } from '@/app/services/mentions';
import styles from './styles.module.css';
import { useEffect, useState } from 'react';

type User = {
    id: number;
    name: string;
    role: string;
  };

export const MentionEditor = () => {
  const [text, setText] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState('');
  const [matchedData, setMatchedData] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  useEffect(() => {
    fetchUSersData().then((data) => setUsers(data));
  }, []);
  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(users)
    setText(e.target.value);
  }

  useEffect(() => {
    if(text.length <= 0)
    {
        setError('');
        return;
    } else {
    const mentions = text.split('@')[1];
    if(!mentions)
    {
        setError('Please enter a valid mention');
        return;
    } 
    console.log('mentions', mentions)
    if (mentions && users.length > 0) {
        setError('');
    const foundData = users.filter((user)=>user.name.toLowerCase().includes(mentions.toLowerCase()))
      console.log(foundData)
      setMatchedData(foundData);
    } else{
        setError('No user found');
        return;
    }
}
  }, [text, users]);
  const handleMention = (user: User) => {
    setSelectedUser(user);
  }
  
  return (
    <div className={styles.mentionEditor}>
      <div className={styles.mentionEditorHeader}>
        <div className={styles.mentionEditorHeaderTitle}>
          <h1>Mention Editor</h1>
          <input type="text" value={text} onChange={handleInput} />
        </div>
      </div>
      <div className={styles.mentionEditorContent}>
        <div className={styles.mentionEditorContentText}>
          <p>{text}</p>
        </div>
      </div>
      {matchedData.length>0 && matchedData.map((user)=><div key={user.id} onClick={()=>handleMention(user)}>{user.name}</div>)}
      {error && <div className={styles.error}>{error}</div>}
    </div>
  );
};