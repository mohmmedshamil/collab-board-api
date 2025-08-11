# Collaborative Task Board API

---
## steps to run API

 #### npm i
 #### npm run dev

## steps to run socket client

 #### node socketClient.js

## Implementation Details

### RESTful Endpoints
- The backend uses **Express.js** for defining REST API endpoints for managing boards and tasks.
- **MongoDB** (via **Mongoose**) is used to store boards, tasks, and users.
- Boards have a **title** and a list of **members** (user IDs).
- Tasks belong to a board and contain **title**, **description**, **status**, and **createdAt** timestamp.

### Redis Caching
- To improve performance, task list requests (`GET /boards/:boardId/tasks`) are cached in **Redis**.
- Each unique query combination generates a cache key.
- Cached data expires after **60 seconds**.
- When a new task is added, the cache for that board’s task list is deleted to avoid stale data.

### Socket.IO for Real-Time Updates
- The server sets up **Socket.IO** for real-time communication.
- Clients connect and join a room specific to a board by sending `joinBoard` with the board ID.
- When a new task is created, the server emits a `taskCreated` event to all clients connected to that board’s room.
- This allows all collaborators to see task updates instantly without refreshing.


## API Endpoints and Example Data

#### 1. Create a Board

**Endpoint:**  POST http://localhost:5000/boards

**Request Body:**  
json
{
  "title": "Project Alpha",
  "members": ["user1", "user2"]
}

#### 2. Create a Task in a Board

**Endpoint:**  POST http://localhost:5000/boards/<boardId>/task

**Request Body:**  
json
{
  "title": "Design login page",
  "description": "Create the UI for the login form",
  "status": "todo"
}

#### 3. Get All Tasks for a Board

GET http://localhost:5000/boards/<boardId>/tasks


#### 4. Get Tasks for a Board Filtered by Status
GET http://localhost:5000/boards/<boardId>/tasks?status=todo


