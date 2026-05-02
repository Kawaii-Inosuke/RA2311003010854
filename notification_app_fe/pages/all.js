import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Typography, Button, Box, List, ListItem, ListItemText, Paper, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import Link from 'next/link';

export default function All() {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState('All');

  const fetchData = (type) => {
    let url = '/api/notifications';
    if (type && type !== 'All') url += `?notification_type=${type}`;
    axios.get(url).then(res => setData(res.data.notifications));
  };

  useEffect(() => {
    fetchData('All');
  }, []);

  const handleFilter = (e) => {
    const val = e.target.value;
    setFilter(val);
    fetchData(val);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h5">All Notifications</Typography>
        <Link href="/" passHref><Button variant="outlined" size="small">Priority</Button></Link>
      </Box>
      
      <FormControl fullWidth size="small" sx={{ mb: 2 }}>
        <InputLabel>Filter Type</InputLabel>
        <Select value={filter} label="Filter Type" onChange={handleFilter}>
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Placement">Placement</MenuItem>
          <MenuItem value="Result">Result</MenuItem>
          <MenuItem value="Event">Event</MenuItem>
        </Select>
      </FormControl>

      <Paper variant="outlined">
        <List>
          {data.map(n => (
            <ListItem key={n.ID} divider>
              <ListItemText 
                primary={n.Message}
                secondary={`${n.Type} | ${n.Timestamp}`}
              />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Container>
  );
}
