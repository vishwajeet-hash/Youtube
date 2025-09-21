
---

# YouTube Companion Dashboard - API Documentation

## Overview

This mini-dashboard allows users to:

* Fetch details of their uploaded video
* Manage comments (add, reply, delete)
* Update video title and description
* Maintain personal notes for the video
* Track all actions via event logs

> **Note:** The app uses a stored OAuth token, so no login is required on the hosted version.

---

## API Endpoints

### **YouTube Video**

| Endpoint                 | Method | Request Body / Params             | Description                      |
| ------------------------ | ------ | --------------------------------- | -------------------------------- |
| `/api/youtube/video/:id` | GET    | `id` in URL                       | Fetch video details              |
| `/api/youtube/video`     | PUT    | `{ videoId, title, description }` | Update video title & description |

### **Comments**

| Endpoint                           | Method | Request Body / Params | Description                                 |
| ---------------------------------- | ------ | --------------------- | ------------------------------------------- |
| `/api/youtube/comments/:videoId`   | GET    | `videoId` in URL      | Fetch all top-level comments (with replies) |
| `/api/youtube/comment`             | POST   | `{ videoId, text }`   | Add a top-level comment                     |
| `/api/youtube/reply`               | POST   | `{ parentId, text }`  | Reply to a comment                          |
| `/api/youtube/comments/:commentId` | DELETE | `commentId` in URL    | Delete a comment                            |

### **Notes**

| Endpoint              | Method | Request Body / Params | Description               |
| --------------------- | ------ | --------------------- | ------------------------- |
| `/api/notes/:videoId` | GET    | `videoId` in URL      | Get all notes for a video |
| `/api/notes`          | POST   | `{ videoId, note }`   | Add a note for a video    |
| `/api/notes/:id`      | DELETE | `id` in URL           | Delete a note             |

### **Event Logs** (Optional for Admin)

| Endpoint    | Method | Description                              |
| ----------- | ------ | ---------------------------------------- |
| `/api/logs` | GET    | Fetch recent event logs (action history) |

---

## Database Schema (SQLite)

### **video\_notes**

| Column       | Type                              | Description             |
| ------------ | --------------------------------- | ----------------------- |
| `id`         | INTEGER PRIMARY KEY AUTOINCREMENT | Unique ID               |
| `video_id`   | TEXT                              | YouTube video ID        |
| `note`       | TEXT                              | Note content            |
| `created_at` | TIMESTAMP                         | Automatically generated |

### **event\_logs**

| Column            | Type                              | Description                                       |
| ----------------- | --------------------------------- | ------------------------------------------------- |
| `id`              | INTEGER PRIMARY KEY AUTOINCREMENT | Unique ID                                         |
| `event_type`      | TEXT                              | Action type (`add_comment`, `update_video`, etc.) |
| `video_id`        | TEXT                              | Related video ID (nullable for generic events)    |
| `payload`         | TEXT                              | JSON string with request details                  |
| `response_status` | INTEGER                           | HTTP status of the action                         |
| `created_at`      | TIMESTAMP                         | Timestamp of the event                            |

---

### Notes

1. **Stored OAuth token** ensures the backend can perform YouTube actions without requiring user login.
2. **All actions** (comments, notes, video edits) are logged in `event_logs` for auditing/demo.
3. **SQLite database** file: `notes.db` contains both `video_notes` and `event_logs` tables.

---
