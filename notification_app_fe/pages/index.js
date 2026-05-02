import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Typography, Button, Box, List, ListItem, ListItemText, Paper } from '@mui/material';
import Link from 'next/link';

export default function Home() {
  const [data, setData] = useState([]);
  const [read, setRead] = useState([]);

  useEffect(() => {
    // Using 'limit=10' parameter as per Stage 2 requirements
    axios.get('/api/notifications?limit=10').then(res => {
      const sorted = res.data.notifications.sort((a,b) => {
        const w = {"Placement":3, "Result":2, "Event":1};
        return (w[b.Type]||0) - (w[a.Type]||0) || new Date(b.Timestamp) - new Date(a.Timestamp);
      });
      setData(sorted);
    });
    setRead(JSON.parse(localStorage.getItem('read') || '[]'));
  }, []);

  const mark = (id) => {
    if (!read.includes(id)) {
      const next = [...read, id];
      setRead(next);
      localStorage.setItem('read', JSON.stringify(next));
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h5">Priority Inbox</Typography>
        <Link href="/all" passHref><Button variant="outlined" size="small">All</Button></Link>
      </Box>
      <Paper variant="outlined">
        <List>
          {data.map(n => (
            <ListItem 
              key={n.ID} 
              divider 
              onClick={() => mark(n.ID)}
              style={{ background: read.includes(n.ID) ? '#fff' : '#f5f5f5', cursor: 'pointer' }}
            >
              <ListItemText 
                primary={<b>{n.Message} {read.includes(n.ID) ? '' : '(NEW)'}</b>}
                secondary={`${n.Type} | ${n.Timestamp}`}
              />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Container>
  );
}
