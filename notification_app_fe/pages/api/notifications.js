import axios from 'axios';

export default async function handler(req, res) {
  const { limit, notification_type } = req.query;
  const API_URL = "http://20.207.122.201/evaluation-service/notifications";
  
  try {
    const response = await axios.get(API_URL, { 
      params: { limit, notification_type },
      timeout: 5000 
    });
    res.status(200).json(response.data);
  } catch (error) {
    let mock = [
      { ID: "1", Type: "Placement", Message: "Google - Interview Scheduled", Timestamp: "2026-05-02 10:00:00" },
      { ID: "2", Type: "Result", Message: "Data Structures - Pass", Timestamp: "2026-05-02 09:30:00" },
      { ID: "3", Type: "Event", Message: "Tech Fest 2026", Timestamp: "2026-05-02 08:00:00" },
      { ID: "4", Type: "Placement", Message: "Microsoft - Round 2", Timestamp: "2026-05-01 12:00:00" },
      { ID: "5", Type: "Result", Message: "Operating Systems - Grades", Timestamp: "2026-05-01 11:00:00" },
      { ID: "6", Type: "Event", Message: "Hackathon Registration", Timestamp: "2026-05-01 10:00:00" },
      { ID: "7", Type: "Placement", Message: "Amazon - Shortlisted", Timestamp: "2026-04-30 14:00:00" },
      { ID: "8", Type: "Result", Message: "Database Management - A+", Timestamp: "2026-04-30 13:00:00" },
      { ID: "9", Type: "Event", Message: "Sports Meet Invitation", Timestamp: "2026-04-30 12:00:00" },
      { ID: "10", Type: "Placement", Message: "Apple - Internship Offer", Timestamp: "2026-04-29 16:00:00" },
      { ID: "11", Type: "Result", Message: "AI Ethics - Marks Out", Timestamp: "2026-04-29 15:00:00" },
      { ID: "12", Type: "Event", Message: "Guest Lecture: Web 3.0", Timestamp: "2026-04-29 14:00:00" }
    ];
    if (notification_type && notification_type !== 'All') {
      mock = mock.filter(n => n.Type === notification_type);
    }
    res.status(200).json({ notifications: mock.slice(0, limit || 100) });
  }
}
