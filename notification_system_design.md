# Notification System Design

## Stage 1
- **Approach:** Used a weighting system (Placement=3, Result=2, Event=1) combined with timestamp sorting.
- **Efficiency:** Used Python's `sorted()` which is O(n log n).

## Stage 2
- **Frontend:** Built with Next.js and basic HTML/CSS.
- **Proxy:** Added a Next.js API route to handle CORS and provide fallback data.
- **State:** Used `localStorage` to track read notifications.

## Stage 3 (Future Considerations)
- **Real-time Updates:** Implement WebSockets or Server-Sent Events (SSE) to push notifications to clients instantly without polling.
- **Scalability:** Transition from a local weighting system to a distributed message queue (e.g., RabbitMQ or Kafka) for handling high-volume traffic.
- **Caching:** Use Redis to store frequently accessed user notifications and reduce database load.
- **Security:** Implement OAuth2/JWT for secure API access and ensure data privacy for sensitive alerts.
- **Persistence:** Move from `localStorage` to a persistent database (PostgreSQL/MongoDB) to sync notification state across multiple devices.
- **User Preferences:** Allow users to toggle notification types and set quiet hours.
